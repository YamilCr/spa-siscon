# 03. Decision CMS: Sanity vs Strapi

## Objetivo

Elegir el CMS mas conveniente para la demo web premium industrial de Siscon, teniendo en cuenta:

- Nuxt 4 + Vue 3 + TypeScript;
- contenido editable;
- preview;
- performance;
- velocidad de implementacion;
- facilidad para un cliente no tecnico;
- escalabilidad hacia produccion.

## Fuentes Revisadas

- Sanity Nuxt.js quick start: https://www.sanity.io/docs/nuxt-js-quickstart/setting-up-your-studio
- Sanity Visual Editing with Nuxt: https://www.sanity.io/docs/visual-editing/visual-editing-with-nuxt
- Strapi Content-Type Builder: https://docs.strapi.io/cms/features/content-type-builder

## Resumen Ejecutivo

Para esta demo, recomiendo **Sanity**.

Motivo principal: necesitamos avanzar rapido con una web premium de marketing/contenido, secciones flexibles, preview editorial, buen DX con Nuxt y una arquitectura que no nos obligue a mantener backend propio desde el primer dia.

Strapi sigue siendo una muy buena opcion si el cliente quiere ownership total, self-hosting, API propia, base de datos controlada y un panel mas tradicional. Pero para esta prueba, agrega mas peso operativo del necesario.

## Comparacion Rapida

| Criterio | Sanity | Strapi |
|---|---|---|
| Velocidad para demo | Alta | Media |
| Panel para cliente | Muy flexible, editorial | Mas tradicional, tipo admin |
| Preview visual | Muy fuerte con Presentation/Visual Editing | Posible, pero requiere mas armado |
| Modelado modular | Excelente con schemas y arrays de secciones | Fuerte con content types, components y dynamic zones |
| Hosting CMS | Gestionado por Sanity | Self-hosted o Strapi Cloud |
| Mantenimiento | Bajo al inicio | Medio/alto si self-hosted |
| Integracion Nuxt | Guia oficial y modulo Nuxt | Via REST/GraphQL/cliente HTTP |
| Control de base de datos | Bajo | Alto |
| Ideal para | Sitios premium editoriales | Backends custom y APIs propias |

## Sanity

### Ventajas

- Muy buen fit para sitios premium con contenido modular.
- Permite separar frontend y contenido sin levantar infraestructura propia.
- Tiene quickstart oficial para Nuxt.
- Tiene Visual Editing con Nuxt, incluyendo overlays, preview embebida, cambios en vivo y switching entre drafts/publicado.
- GROQ permite consultas precisas para paginas y secciones.
- El Studio se puede personalizar mucho.
- Reduce carga DevOps para la demo.

### Desventajas

- Menos ownership sobre la base de datos.
- GROQ suma una curva de aprendizaje.
- El modelo mental es mas editorial/headless que backend tradicional.
- Si el cliente exige self-hosting completo, no es la opcion natural.

### Fit para Siscon

Muy alto para:

- Home editable.
- Servicios editables.
- Proyectos/galeria.
- SEO por pagina.
- Bloques modulares.
- Preview de cambios.
- Contenido de marketing B2B.

## Strapi

### Ventajas

- Open-source y orientado a backend propio.
- Panel admin familiar.
- Content-Type Builder visual para crear collection types, single types y components.
- Draft & Publish, i18n, media library y RBAC disponibles en el ecosistema.
- APIs REST/GraphQL utiles si el producto crece mas alla de una web.
- Mejor si queremos controlar base de datos, permisos y backend.

### Desventajas

- Para una demo simple, exige mas configuracion y mantenimiento.
- Si es self-hosted, hay que operar servidor, base de datos, backups, actualizaciones y seguridad.
- La experiencia de preview editorial para una web premium requiere mas trabajo.
- Puede ser demasiado pesado si el objetivo inicial es validar frontend, contenido y direccion visual.

### Fit para Siscon

Alto si el proyecto evoluciona a:

- portal de clientes;
- base de proyectos privada;
- integraciones internas;
- APIs custom;
- administracion avanzada de usuarios;
- self-hosting empresarial.

Para esta demo, es una opcion mas pesada.

## Recomendacion Final

### Elegir para la demo

```txt
Sanity
```

### Por que

- Menos friccion inicial.
- Mejor experiencia editorial.
- Buen soporte oficial para Nuxt.
- Visual Editing encaja con la idea de vender web premium editable.
- Permite trabajar con frontend de alta calidad sin distraernos con infraestructura CMS.
- El contenido modular de servicios, proyectos, heroes y CTAs se modela muy bien.

## Estrategia de Implementacion

No conectar Sanity inmediatamente en el primer scaffold.

Primero:

1. Crear Nuxt 4.
2. Definir tipos TypeScript que representen el futuro CMS.
3. Implementar data mock local.
4. Construir UI con esos modelos.
5. Abstraer media y contenido.
6. Integrar Sanity cuando el sitio ya tenga forma.

Esto evita bloquear la demo por credenciales, datasets o configuracion del Studio.

## Modelos Iniciales para Sanity

### `siteSettings`

Tipo: document singleton.

Campos:

- `siteName`
- `tagline`
- `logo`
- `logoDark`
- `contactEmail`
- `phone`
- `whatsapp`
- `address`
- `socialLinks`
- `defaultSeo`
- `mainNavigation`
- `footerNavigation`

### `page`

Tipo: document.

Campos:

- `title`
- `slug`
- `seo`
- `hero`
- `sections`

Uso:

- Home.
- Empresa.
- Obras y Servicios.
- Proyectos.
- Contacto.

### `service`

Tipo: document.

Campos:

- `title`
- `slug`
- `summary`
- `description`
- `category`
- `capabilities`
- `benefits`
- `featured`
- `order`
- `media`
- `seo`

### `project`

Tipo: document.

Campos:

- `title`
- `slug`
- `summary`
- `sector`
- `services`
- `location`
- `year`
- `scope`
- `result`
- `featured`
- `mediaGallery`
- `seo`

### `sector`

Tipo: document.

Campos:

- `title`
- `slug`
- `summary`
- `media`
- `order`

### `clientLogo`

Tipo: document.

Campos:

- `name`
- `logo`
- `website`
- `order`
- `visible`

## Objetos Reutilizables

### `seo`

Campos:

- `title`
- `description`
- `ogImage`
- `canonical`
- `noIndex`

### `cta`

Campos:

- `label`
- `href`
- `variant`
- `openInNewTab`

### `mediaAsset`

Campos:

- `asset`
- `alt`
- `caption`
- `provider`
- `cloudinaryId`
- `attribution`
- `license`

### `hero`

Campos:

- `eyebrow`
- `title`
- `subtitle`
- `primaryCta`
- `secondaryCta`
- `media`
- `stats`

### `sectionBlock`

Para paginas modulares.

Tipos sugeridos:

- `valuePillarsSection`
- `servicesGridSection`
- `capabilitiesSection`
- `featuredProjectsSection`
- `safetyQualitySection`
- `sectorsSection`
- `clientsSection`
- `finalCtaSection`

## Decision para Codigo

Cuando empecemos el scaffold, crear:

```txt
types/content.ts
data/site.ts
data/services.ts
data/projects.ts
data/sectors.ts
data/pages.ts
```

Y disenar los componentes para recibir props tipadas.

Luego Sanity reemplaza esos mocks mediante:

```txt
composables/useCmsContent.ts
server/api/content/*
```

o consultas directas con `@nuxtjs/sanity`, segun convenga.

## Plan de Migracion Mock -> Sanity

1. Mantener interfaces TypeScript estables.
2. Crear schemas Sanity equivalentes.
3. Cargar contenido base.
4. Implementar queries GROQ.
5. Mapear respuesta Sanity a tipos internos.
6. Activar preview/drafts.
7. Conectar Visual Editing.
8. Mantener fallback mock para desarrollo local.

## Nota sobre Strapi

Strapi queda como segunda opcion valida si el cliente pide:

- self-hosting;
- ownership total de datos;
- base de datos propia;
- APIs custom;
- roles avanzados;
- integraciones backend mas complejas.

En ese caso, se puede reutilizar casi toda la arquitectura frontend si mantenemos los tipos internos y el adapter `useCmsContent`.

