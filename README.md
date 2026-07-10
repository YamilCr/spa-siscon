# Siscon Industry - Demo Web Premium

Demo web industrial construida con Nuxt 4, Vue 3, TypeScript, Tailwind CSS, GSAP local/lazy, Sanity preparado, Cloudinary preparado, SEO, formularios comerciales y QA con Playwright.

El objetivo del proyecto es validar una experiencia premium para una empresa de obras y servicios industriales: servicios, proyectos, sectores, contacto comercial, intranet y contenido editable a futuro.

## Stack

- Frontend: Nuxt 4 + Vue 3 + TypeScript
- Estilos: Tailwind CSS 4
- Motion: CSS transitions, `v-reveal`, GSAP solo con imports locales/lazy
- Media: assets locales con soporte preparado para Cloudinary
- CMS: Sanity preparado, con mocks locales como fallback
- Validacion: Zod
- QA: Playwright
- Deploy recomendado: Vercel, Netlify o Cloudflare Pages

## Requisitos

Usar Node segun `package.json`:

```bash
node >=22.12.0 <23
```

Si usas `nvm`, revisar tambien:

```bash
.node-version
```

## Instalacion

```bash
npm install
```

Crear variables locales si hacen falta:

```bash
cp .env.example .env
```

En Windows PowerShell, si no existe `cp`, crear el archivo manualmente o usar:

```powershell
Copy-Item .env.example .env
```

## Scripts

Levantar desarrollo:

```bash
npm run dev
```

Build de produccion:

```bash
npm run build
```

Preview del build:

```bash
npm run preview
```

Generar sitio estatico, si se decide usar modo static:

```bash
npm run generate
```

QA con Playwright, usando un servidor ya levantado en `http://127.0.0.1:3000`:

```bash
npm run qa:e2e
```

QA levantando servidor automaticamente:

```powershell
$env:QA_START_SERVER='true'; node scripts\qa-playwright.mjs
```

Los reportes se guardan en:

```txt
output/playwright/{fecha}/qa-report.md
```

## Exponer con ngrok

El proyecto ya permite hosts `ngrok-free.app` en `nuxt.config.ts`.

Levantar Nuxt escuchando fuera de localhost:

```bash
npm run dev -- --host 0.0.0.0 --port 3000
```

Luego exponer:

```bash
ngrok http 3000
```

## Estructura principal

```txt
app/
  components/
    cards/              Cards de servicios y proyectos
    layout/             Header y footer
    sections/           Secciones reutilizables
    ui/                 UI comun: botones, search, media, back-to-top
  composables/          Media, CMS, navigation, motion
  data/                 Contenido mock/local editable
  pages/                Rutas Nuxt
  plugins/              Directivas e instrumentacion
  types/                Tipos TypeScript
  utils/                SEO, schema, validacion, integraciones
public/
  media/                Imagenes, videos, logos y clientes
server/
  routes/               API, sitemap, robots
scripts/
  qa-playwright.mjs     QA visual/funcional
docs/
  *.md                  Documentacion por etapa
```

## Como agregar un nuevo servicio

Los servicios se cargan en:

```txt
app/data/services.ts
```

Donde se renderizan:

```txt
Home:                 app/components/sections/ServicesGrid.vue
Obras y Servicios:    app/components/sections/ServicesGrid.vue
Detalle de servicio:  app/pages/obras-y-servicios/[slug].vue
Cards relacionadas:   app/components/cards/ServiceCard.vue
Formulario:           app/components/sections/ContactFormSection.vue
Busqueda:             app/data/search.ts
```

Cada servicio usa el tipo:

```ts
export interface Service {
  title: string
  slug: string
  summary: string
  category: string
  capabilities: string[]
  benefits: string[]
  media: MediaAsset
  featured?: boolean
  order: number
}
```

Ejemplo:

```ts
{
  title: 'Mantenimiento industrial',
  slug: 'mantenimiento-industrial',
  summary: 'Servicio preventivo y correctivo para instalaciones industriales.',
  category: 'Mantenimiento',
  capabilities: [
    'Diagnostico en campo',
    'Intervenciones programadas',
    'Documentacion tecnica',
  ],
  benefits: [
    'Menor parada operativa',
    'Mayor continuidad',
    'Trazabilidad del servicio',
  ],
  media: mediaAssets.serviceMaintenance,
  featured: true,
  order: 8,
}
```

Despues de agregarlo:

- Aparece en la grilla de servicios.
- Tiene pagina automatica en `/obras-y-servicios/{slug}`.
- Puede aparecer en la busqueda porque `app/data/search.ts` indexa `services`.
- Si el formulario debe ofrecerlo, ya aparece porque `ContactFormSection` lee `services`.

Checklist:

- `slug` unico, en minusculas, sin espacios.
- `media` existente en `app/data/media.ts`.
- `capabilities` y `benefits` claros y comerciales.
- `order` coherente con el orden visual esperado.

## Como agregar un nuevo proyecto

Los proyectos se cargan en:

```txt
app/data/projects.ts
```

Donde se renderizan:

```txt
Home:       app/components/sections/FeaturedProjects.vue
Proyectos:  app/pages/proyectos.vue
Card:       app/components/cards/ProjectCard.vue
Busqueda:   app/data/search.ts
```

Cada proyecto usa el tipo:

```ts
export interface Project {
  title: string
  slug: string
  summary: string
  problem: string
  solution: string
  sector: string
  services: string[]
  appliedService: string
  location: string
  year: string
  scope: string
  result: string
  media: MediaAsset
  featured?: boolean
}
```

Ejemplo:

```ts
{
  title: 'Adecuacion electrica en planta',
  slug: 'adecuacion-electrica-planta',
  summary: 'Intervencion electrica para mejorar continuidad operativa.',
  problem: 'La planta necesitaba adecuar tableros y protecciones sin detener la operacion.',
  solution: 'Se planifico la intervencion por etapas con control de seguridad y documentacion.',
  sector: 'Energia',
  services: ['Electricidad', 'Mantenimiento'],
  appliedService: 'Electricidad BT y MT',
  location: 'Chubut',
  year: '2026',
  scope: 'Adecuacion y puesta en servicio',
  result: 'Sistema electrico actualizado con menor riesgo operativo.',
  media: mediaAssets.projectElectrical,
  featured: true,
}
```

Despues de agregarlo:

- Aparece en `FeaturedProjects` si se pasa dentro de `projects`.
- Aparece en la pagina `/proyectos`.
- Puede aparecer en la busqueda porque `app/data/search.ts` indexa `projects`.

## Como agregar un nuevo sector

Los sectores se cargan en:

```txt
app/data/sectors.ts
```

Donde se renderizan:

```txt
Home:      app/components/sections/SectorList.vue
Busqueda:  app/data/search.ts
```

## Como agregar una card institucional o de proceso

Algunas secciones tienen cards internas definidas dentro del mismo componente. Si queres sumar, quitar o cambiar esas cards, editar el array local del componente correspondiente:

```txt
Pilares de valor:      app/components/sections/ValuePillars.vue
Capacidades tecnicas:  app/components/sections/CapabilitiesBand.vue
Proceso home:          app/components/sections/ProcessSteps.vue
Calidad y seguridad:   app/components/sections/SafetyQuality.vue
Intranet:              app/pages/intranet.vue
Empresa:               app/pages/empresa.vue
```

Regla practica:

- Si la card representa una oferta comercial, usar `services.ts`.
- Si la card representa un caso de obra, usar `projects.ts`.
- Si la card representa una industria o mercado, usar `sectors.ts`.
- Si la card es solo narrativa de una seccion, editar el array local del componente.

Tipo:

```ts
export interface Sector {
  title: string
  slug: string
  summary: string
}
```

Ejemplo:

```ts
{
  title: 'Agroindustria',
  slug: 'agroindustria',
  summary: 'Obras y servicios para plantas productivas y logistica industrial.',
}
```

Despues de agregarlo:

- Aparece en la seccion de sectores de la home.
- Se indexa en la busqueda publica.

## Como agregar imagenes locales

1. Copiar la imagen a una carpeta dentro de `public/media/`.

Recomendacion de carpetas:

```txt
public/media/services/
public/media/projects/
public/media/backgrounds/
public/media/hero/
public/media/logos/
public/media/clients/
```

2. Registrar el asset en:

```txt
app/data/media.ts
```

Ejemplo para imagen local:

```ts
projectElectrical: {
  id: 'project-electrical',
  provider: 'local',
  type: 'image',
  src: '/media/projects/electrical-01.jpg',
  alt: 'Adecuacion electrica en planta industrial',
  width: 1200,
  height: 800,
  transformations: { width: 1100, height: 720, crop: 'fill', gravity: 'auto' },
}
```

3. Usar el asset desde un servicio o proyecto:

```ts
media: mediaAssets.projectElectrical
```

Buenas practicas:

- Usar imagenes reales y relevantes para industria.
- Evitar fotos oscuras, borrosas o demasiado genericas.
- Completar siempre `alt`, `width` y `height`.
- Mantener nombres de archivo simples: minusculas, guiones, sin espacios.
- Comprimir imagenes antes de subirlas al repo si son locales.

## Como agregar videos locales

1. Copiar el video a:

```txt
public/media/hero/
```

2. Preferir formatos livianos:

```txt
.webm para navegadores modernos
.mp4 como fallback si hace falta
```

3. Agregar tambien un poster:

```txt
public/media/hero/poster-nuevo.jpg
```

4. Registrar el asset:

```ts
heroVideoNew: {
  id: 'hero-video-new',
  provider: 'local',
  type: 'video',
  src: '/media/hero/nuevo.webm',
  poster: '/media/hero/poster-nuevo.jpg',
  alt: 'Operacion industrial en planta',
  resourceType: 'video',
}
```

5. Usarlo en un hero:

```ts
media: mediaAssets.heroVideoNew
```

Buenas practicas para video:

- Mantenerlo corto y en loop natural.
- Evitar videos muy pesados en hero.
- Usar poster optimizado.
- Revisar Lighthouse si el video cambia el LCP.

## Como usar Cloudinary

El proyecto esta preparado para Cloudinary mediante `MediaAsset` y `useMedia()`.

Variables:

```env
NUXT_PUBLIC_CLOUDINARY_ENABLED=true
NUXT_PUBLIC_CLOUDINARY_CLOUD_NAME=tu_cloud_name
NUXT_PUBLIC_CLOUDINARY_DEFAULT_IMAGE_QUALITY=auto
```

Ejemplo de asset Cloudinary:

```ts
serviceCloudinaryExample: {
  id: 'service-cloudinary-example',
  provider: 'cloudinary',
  type: 'image',
  src: '/media/services/fallback.jpg',
  alt: 'Servicio industrial',
  width: 1200,
  height: 800,
  cloudinaryId: 'siscon/services/servicio-industrial',
  transformations: {
    width: 900,
    height: 700,
    crop: 'fill',
    gravity: 'auto',
    quality: 'auto',
    format: 'auto',
  },
}
```

Si Cloudinary no esta activo o falta `cloudinaryId`, el sistema usa `src` como fallback local.

## Busqueda publica

La busqueda vive en:

```txt
app/components/ui/SiteSearch.vue
app/data/search.ts
```

El indice combina:

- paginas estaticas;
- servicios;
- proyectos;
- sectores.

Cuando agregas servicios, proyectos o sectores, se indexan automaticamente. Para agregar una pagina institucional nueva, agregarla manualmente al array `pages` en `app/data/search.ts`.

Ejemplo:

```ts
{
  id: 'page-certificaciones',
  type: 'Pagina',
  title: 'Certificaciones',
  description: 'Normas, calidad, seguridad y documentacion tecnica.',
  href: '/certificaciones',
  keywords: ['calidad', 'seguridad', 'normas', 'certificaciones'],
}
```

## CMS y contenido editable

Hoy la demo usa mocks locales:

```txt
app/data/services.ts
app/data/projects.ts
app/data/sectors.ts
app/data/site.ts
app/utils/cmsMocks.ts
```

La integracion con Sanity esta preparada para migrar progresivamente. La idea recomendada:

1. Mantener la forma de los tipos TypeScript.
2. Crear schemas equivalentes en Sanity.
3. Reemplazar los mocks por queries GROQ.
4. Mantener fallback local mientras se valida produccion.

## Motion y performance

Reglas del proyecto:

- GSAP no se carga globalmente.
- GSAP se importa local/lazy solo donde aporta valor real.
- La mayoria del motion usa CSS, `transform` y `opacity`.
- No animar `width`, `height`, `top`, `left` ni propiedades de layout.
- Respetar `prefers-reduced-motion`.
- El parallax es minimo, solo desktop, y no corre con reduced motion.

Archivos relevantes:

```txt
app/composables/useGsapHeroMotion.ts
app/composables/useSubtleHeroParallax.ts
app/plugins/reveal.ts
app/assets/css/main.css
```

## QA antes de entregar cambios

Minimo recomendado:

```bash
npm run build
```

QA completa:

```powershell
$env:QA_START_SERVER='true'; node scripts\qa-playwright.mjs
```

Revisar:

- `Failures: 0`
- rutas con status 200;
- un solo `h1` por pagina;
- imagenes rotas 0;
- formulario OK;
- buscador OK;
- back-to-top OK;
- reduced motion OK.

## Deploy

Variables recomendadas para produccion:

```env
NUXT_PUBLIC_SITE_URL=https://dominio-final.com
NUXT_PUBLIC_CLOUDINARY_ENABLED=true
NUXT_PUBLIC_CLOUDINARY_CLOUD_NAME=tu_cloud_name
NUXT_PUBLIC_SANITY_ENABLED=false
CRM_WEBHOOK_URL=
```

Para Vercel, Netlify o Cloudflare Pages:

```bash
npm install
npm run build
```

## Checklist para agregar contenido sin romper la web

- Crear/optimizar imagen o video.
- Guardar asset en `public/media/...` o subirlo a Cloudinary.
- Registrar asset en `app/data/media.ts`.
- Crear card/contenido en `services.ts`, `projects.ts` o `sectors.ts`.
- Verificar que el `slug` sea unico.
- Revisar busqueda si agregaste una pagina nueva.
- Correr `npm run build`.
- Correr QA si el cambio afecta navegacion, formulario, media o layout.
