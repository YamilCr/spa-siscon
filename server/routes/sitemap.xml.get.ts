import { services } from '~/data/services'

const routes = [
  '/',
  '/empresa',
  '/obras-y-servicios',
  ...services.map((service) => `/obras-y-servicios/${service.slug}`),
  '/proyectos',
  '/contacto',
]

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const siteUrl = String(config.public.siteUrl || 'http://127.0.0.1:3000').replace(/\/$/, '')
  const now = new Date().toISOString()

  const urls = routes
    .map(
      (route) => `
  <url>
    <loc>${siteUrl}${route}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${route === '/' || route.startsWith('/obras-y-servicios') ? 'weekly' : 'monthly'}</changefreq>
    <priority>${route === '/' ? '1.0' : route.startsWith('/obras-y-servicios/') ? '0.7' : '0.8'}</priority>
  </url>`,
    )
    .join('')

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}
</urlset>`
})
