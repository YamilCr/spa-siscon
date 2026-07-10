import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'
import { spawn } from 'node:child_process'

const baseUrl = process.env.QA_BASE_URL || 'http://127.0.0.1:3000'
const runId = new Date().toISOString().replace(/[:.]/g, '-')
const outDir = `output/playwright/${runId}`
const shouldStartServer = process.env.QA_START_SERVER === 'true'

const routes = ['/', '/empresa', '/obras-y-servicios', '/proyectos', '/contacto', '/intranet']
const viewports = [
  { name: 'desktop', width: 1440, height: 1000 },
  { name: 'mobile', width: 390, height: 844 },
]

const report = {
  baseUrl,
  startedAt: new Date().toISOString(),
  pages: [],
  form: null,
  search: null,
  reducedMotion: null,
  backToTop: null,
  failures: [],
}

const recordFailure = (scope, message) => {
  report.failures.push({ scope, message })
}

const waitForServer = async () => {
  const deadline = Date.now() + 90000

  while (Date.now() < deadline) {
    try {
      const response = await fetch(baseUrl)
      if (response.ok) {
        return
      }
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 1000))
    }
  }

  throw new Error(`Server did not respond at ${baseUrl}`)
}

let serverProcess
if (shouldStartServer) {
  serverProcess = spawn(
    'cmd.exe',
    ['/c', 'npm.cmd', 'run', 'dev', '--', '--host', '127.0.0.1', '--port', '3000'],
    {
      cwd: process.cwd(),
      shell: false,
      stdio: 'ignore',
      env: {
        ...process.env,
        NUXT_IGNORE_LOCK: '1',
      },
    },
  )

  process.on('exit', () => serverProcess?.kill())
  process.on('SIGINT', () => {
    serverProcess?.kill()
    process.exit(130)
  })

  await waitForServer()
}

const gotoWithRetry = async (page, url) => {
  try {
    return await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 })
  } catch (error) {
    await page.waitForTimeout(1500)
    return page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 })
  }
}

const exerciseLazyMedia = async (page) => {
  await page.evaluate(async () => {
    const previousScrollBehavior = document.documentElement.style.scrollBehavior
    document.documentElement.style.scrollBehavior = 'auto'
    const step = Math.max(window.innerHeight * 0.75, 320)
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight

    for (let position = 0; position <= maxScroll; position += step) {
      window.scrollTo(0, position)
      await new Promise((resolve) => window.setTimeout(resolve, 120))
    }

    window.scrollTo(0, maxScroll)
    await new Promise((resolve) => window.setTimeout(resolve, 250))
    window.scrollTo(0, 0)
    document.documentElement.style.scrollBehavior = previousScrollBehavior
  })
  await page.waitForTimeout(500)
}

await mkdir(outDir, { recursive: true })

const browser = await chromium.launch({ headless: true })

for (const viewport of viewports) {
  const context = await browser.newContext({
    viewport,
    reducedMotion: 'no-preference',
  })
  const page = await context.newPage()
  const consoleErrors = []

  page.on('console', (msg) => {
    if (['error', 'warning'].includes(msg.type())) {
      consoleErrors.push(`${msg.type()}: ${msg.text()}`)
    }
  })

  page.on('pageerror', (error) => {
    consoleErrors.push(`pageerror: ${error.message}`)
  })

  for (const route of routes) {
    const url = `${baseUrl}${route}`
    const response = await gotoWithRetry(page, url)
    await page.waitForSelector('h1', { timeout: 10000 }).catch(() => undefined)
    await exerciseLazyMedia(page)
    const status = response?.status() || 0
    const title = await page.title()
    const h1Count = await page.locator('h1').count()
    const brokenImages = await page.locator('img').evaluateAll((imgs) =>
      imgs
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.getAttribute('src') || img.getAttribute('alt') || 'unknown'),
    )
    const visibleCta = await page.getByText('Solicitar cotizacion').first().isVisible().catch(() => false)
    const screenshot = `${outDir}/${viewport.name}-${route === '/' ? 'home' : route.slice(1)}.png`

    await page.screenshot({ path: screenshot, fullPage: true })

    report.pages.push({
      viewport: viewport.name,
      route,
      status,
      title,
      h1Count,
      brokenImages,
      visibleCta,
      screenshot,
      consoleErrors: [...consoleErrors],
    })

    if (status < 200 || status >= 400) {
      recordFailure(`${viewport.name} ${route}`, `Unexpected status ${status}`)
    }

    if (h1Count !== 1) {
      recordFailure(`${viewport.name} ${route}`, `Expected one h1, found ${h1Count}`)
    }

    if (brokenImages.length > 0) {
      recordFailure(`${viewport.name} ${route}`, `Broken images: ${brokenImages.join(', ')}`)
    }
  }

  await context.close()
}

const formContext = await browser.newContext({ viewport: viewports[0] })
const formPage = await formContext.newPage()
await gotoWithRetry(formPage, `${baseUrl}/contacto`)
await formPage.waitForSelector('#contact-timeline', { timeout: 15000 })
await formPage.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => undefined)
await formPage.waitForTimeout(750)
await formPage.locator('#contact-name').fill('QA Tester')
await formPage.locator('#contact-company').fill('Siscon Demo QA')
await formPage.locator('#contact-email').fill('qa@example.com')
await formPage.locator('#contact-phone').fill('2801234567')
await formPage.locator('#contact-service-type').selectOption('Soldadura y estructuras')
await formPage.locator('#contact-timeline').selectOption('Alta: dentro de 30 dias')
await formPage.locator('#contact-location').fill('Trelew')
await formPage
  .locator('#contact-message')
  .fill('Necesitamos validar el flujo completo de consulta tecnica desde QA.')
await formPage.getByRole('button', { name: /solicitar cotizacion/i }).click()
const success = await formPage
  .getByText('Consulta recibida')
  .waitFor({ timeout: 10000 })
  .then(() => true)
  .catch(() => false)
await formPage.screenshot({ path: `${outDir}/form-success.png`, fullPage: true })
report.form = { success, screenshot: `${outDir}/form-success.png` }
if (!success) {
  recordFailure('contact form', 'Success message did not appear after submit')
}
await formContext.close()

const searchContext = await browser.newContext({ viewport: viewports[0] })
const searchPage = await searchContext.newPage()
await gotoWithRetry(searchPage, `${baseUrl}/`)
await searchPage.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => undefined)
await searchPage.waitForTimeout(750)
await searchPage.getByRole('button', { name: /abrir buscador/i }).click()
await searchPage.getByPlaceholder('Buscar servicios, proyectos o capacidades...').fill('soldadura')
const searchResult = searchPage.getByRole('link', { name: /soldadura y estructuras/i }).first()
const searchHasResult = await searchResult
  .waitFor({ timeout: 10000 })
  .then(() => true)
  .catch(() => false)

if (searchHasResult) {
  await searchResult.click()
  await searchPage.waitForURL(/\/obras-y-servicios\/soldadura-estructuras/, { timeout: 10000 })
}

const searchNavigated = searchPage.url().includes('/obras-y-servicios/soldadura-estructuras')
report.search = {
  query: 'soldadura',
  hasResult: searchHasResult,
  navigated: searchNavigated,
  screenshot: `${outDir}/search-results.png`,
}
await searchPage.screenshot({ path: report.search.screenshot, fullPage: true })
if (!searchHasResult || !searchNavigated) {
  recordFailure('site search', 'Search did not return or navigate to soldadura result')
}
await searchContext.close()

const backToTopContext = await browser.newContext({ viewport: viewports[0] })
const backToTopPage = await backToTopContext.newPage()
await gotoWithRetry(backToTopPage, `${baseUrl}/`)
await backToTopPage.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
const backToTopButton = backToTopPage.getByRole('button', {
  name: /volver al inicio/i,
})
const backToTopVisible = await backToTopButton
  .waitFor({ timeout: 10000 })
  .then(() => true)
  .catch(() => false)

if (backToTopVisible) {
  await backToTopButton.click()
  await backToTopPage.waitForFunction(() => window.scrollY < 20, null, { timeout: 10000 })
}

const backToTopReturned = await backToTopPage.evaluate(() => window.scrollY < 20)
report.backToTop = {
  visible: backToTopVisible,
  returnedToTop: backToTopReturned,
}
if (!backToTopVisible || !backToTopReturned) {
  recordFailure('back to top', 'Button did not appear or did not return to top')
}
await backToTopContext.close()

const reducedContext = await browser.newContext({
  viewport: viewports[0],
  reducedMotion: 'reduce',
})
const reducedPage = await reducedContext.newPage()
await gotoWithRetry(reducedPage, `${baseUrl}/`)
const reducedMotion = await reducedPage.evaluate(() =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches,
)
report.reducedMotion = { matched: reducedMotion }
if (!reducedMotion) {
  recordFailure('reduced motion', 'Browser context did not report reduced motion')
}
await reducedContext.close()

await browser.close()

if (serverProcess) {
  serverProcess.kill()
}

report.finishedAt = new Date().toISOString()

await writeFile(`${outDir}/qa-report.json`, JSON.stringify(report, null, 2))
await writeFile(
  `${outDir}/qa-report.md`,
  [
    '# QA Report',
    '',
    `Base URL: ${baseUrl}`,
    `Started: ${report.startedAt}`,
    `Finished: ${report.finishedAt}`,
    '',
    `Failures: ${report.failures.length}`,
    '',
    ...report.failures.map((failure) => `- ${failure.scope}: ${failure.message}`),
    '',
    '## Pages',
    '',
    ...report.pages.map(
      (page) =>
        `- ${page.viewport} ${page.route}: status ${page.status}, h1 ${page.h1Count}, broken images ${page.brokenImages.length}, screenshot ${page.screenshot}`,
    ),
    '',
    `## Form`,
    '',
    `Success: ${report.form.success}`,
    '',
    `## Search`,
    '',
    `Query: ${report.search.query}`,
    `Has result: ${report.search.hasResult}`,
    `Navigated: ${report.search.navigated}`,
    `Screenshot: ${report.search.screenshot}`,
    '',
    `## Back To Top`,
    '',
    `Visible: ${report.backToTop.visible}`,
    `Returned to top: ${report.backToTop.returnedToTop}`,
    '',
    `## Reduced Motion`,
    '',
    `Matched: ${report.reducedMotion.matched}`,
    '',
  ].join('\n'),
)

console.log(JSON.stringify({ failures: report.failures.length, report: `${outDir}/qa-report.md` }))
