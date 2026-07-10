# 11. Integracion CMS Sanity

## Resultado

Se integro Sanity como CMS opcional, con fallback mock para que la demo no dependa de credenciales ni dataset real.

## Dependencias Agregadas

```txt
@sanity/client
groq
```

## Variables de Entorno

```txt
NUXT_PUBLIC_SANITY_ENABLED=false
NUXT_PUBLIC_SANITY_PROJECT_ID=
NUXT_PUBLIC_SANITY_DATASET=production
NUXT_PUBLIC_SANITY_API_VERSION=2026-07-09
NUXT_PUBLIC_SANITY_USE_CDN=true
```

## Archivos Nuevos

```txt
app/types/cms.ts
app/utils/sanity.ts
app/utils/cmsMocks.ts
app/utils/sanityQueries.ts
app/composables/useCmsContent.ts
server/api/content/home.get.ts
```

## Schemas de Referencia

```txt
sanity/schemas/seo.ts
sanity/schemas/cta.ts
sanity/schemas/siteSettings.ts
sanity/schemas/service.ts
sanity/schemas/project.ts
sanity/schemas/sector.ts
sanity/schemas/clientLogo.ts
sanity/schemas/index.ts
```

Estos schemas sirven como base para crear el Studio real despues.

## Endpoint Implementado

```txt
GET /api/content/home
```

Devuelve:

```txt
status.provider: mock | sanity
status.enabled
status.configured
data.site
data.services
data.projects
data.sectors
```

## Comportamiento

### Sin Sanity configurado

La app usa mocks locales:

```txt
app/data/site.ts
app/data/services.ts
app/data/projects.ts
app/data/sectors.ts
```

### Con Sanity configurado

El endpoint intenta ejecutar `homeContentQuery` y combina la respuesta con fallback mock.

Si Sanity falla, la app vuelve a mock content sin romper la pagina.

## Home Conectada

`app/pages/index.vue` ahora consume:

```txt
useHomeContent()
```

Esto permite que servicios, proyectos y sectores sean reemplazados por contenido CMS sin reescribir componentes.

## Contenido Editable Cubierto

- settings globales;
- navegacion;
- servicios;
- proyectos;
- sectores;
- SEO base;
- datos de contacto;
- logos de clientes como schema de referencia.

## Pendiente para Produccion

- Crear proyecto/dataset Sanity.
- Crear Studio real o app separada de Studio.
- Importar `schemaTypes`.
- Cargar contenido inicial.
- Mapear imagenes Sanity/Cloudinary a `MediaAsset`.
- Activar preview/drafts.
- Agregar Visual Editing si el cliente lo requiere.

## Verificacion

```txt
npm run build
```

El build compila correctamente.

