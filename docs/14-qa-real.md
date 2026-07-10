# 14. QA Real

## Objetivo

Validar la demo premium en navegador real antes de avanzar a deploy, cubriendo rutas principales, responsive, imagenes, formulario comercial, estado de reduced motion y errores visibles de consola.

## Herramienta

- Playwright con Chromium.
- Script local: `scripts/qa-playwright.mjs`.
- Evidencia generada en `output/playwright/`.

## Alcance ejecutado

- Rutas: `/`, `/empresa`, `/obras-y-servicios`, `/proyectos`, `/contacto`.
- Viewports:
  - Desktop: `1440x1000`.
  - Mobile: `390x844`.
- Checks automatizados:
  - status HTTP por ruta;
  - un solo `h1` por pagina;
  - imagenes cargadas sin roturas;
  - screenshot full page por ruta y viewport;
  - submit real del formulario de contacto;
  - contexto `prefers-reduced-motion: reduce`;
  - errores y warnings de consola por pagina.

## Problemas encontrados y correcciones

1. Error SSR 500 por directiva `v-reveal`.
   - Causa: la directiva estaba registrada como plugin client-only y SSR intentaba leer props de una directiva no disponible.
   - Correccion: se convirtio en plugin universal en `app/plugins/reveal.ts`.

2. Paginas internas sin `h1`.
   - Causa: `SectionHeader` siempre renderizaba `h2`.
   - Correccion: `SectionHeader` ahora acepta `as="h1"` y se aplico en `empresa`, `proyectos` y `contacto`.

3. Falsos positivos de imagenes rotas.
   - Causa: el test leia `naturalWidth` antes de que el lazy loading cargara imagenes fuera del primer viewport.
   - Correccion: el script ahora hace scroll controlado y solo marca como rota una imagen completa con `naturalWidth === 0`.

4. Falso negativo en formulario.
   - Causa: el test podia interactuar antes de finalizar hidratacion.
   - Correccion: el script espera hidratacion/red estable antes de completar y enviar el formulario.

## Resultado

QA final: `0` fallas.

Reporte:

- `output/playwright/qa-report.md`
- `output/playwright/qa-report.json`

Screenshots principales:

- `output/playwright/desktop-home.png`
- `output/playwright/mobile-home.png`
- `output/playwright/desktop-obras-y-servicios.png`
- `output/playwright/mobile-obras-y-servicios.png`
- `output/playwright/form-success.png`

## Validacion tecnica

Comandos ejecutados:

```bash
node scripts/qa-playwright.mjs
npm run build
```

Build final: exitoso.

Notas no bloqueantes del build:

- warnings de sourcemap de `nuxt:module-preload-polyfill` y `@tailwindcss/vite`;
- deprecation warning transitorio de una dependencia Vue/Nitro.

## Estado

Paso 14 completado. La demo queda lista para preparar deploy de prueba.
