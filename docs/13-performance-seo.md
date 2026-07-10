# 13. Performance y SEO

## Resultado

Se implemento una primera capa de optimizacion SEO/performance para la demo Nuxt.

## Archivos Actualizados

```txt
nuxt.config.ts
.env.example
app/types/content.ts
app/utils/seo.ts
app/pages/index.vue
app/pages/empresa.vue
app/pages/obras-y-servicios.vue
app/pages/proyectos.vue
app/pages/contacto.vue
```

## Archivos Nuevos

```txt
server/routes/robots.txt.get.ts
server/routes/sitemap.xml.get.ts
app/plugins/web-vitals.client.ts
```

## Implementado

### Metadata dinamica

`applyPageSeo()` ahora genera:

- title;
- description;
- robots;
- canonical;
- Open Graph;
- Twitter card;
- OG image por pagina.

### Schema.org

Se agregaron helpers:

```txt
applyOrganizationSchema()
applyServiceSchema()
```

Aplicados en:

```txt
/
/obras-y-servicios
```

### Sitemap

Ruta:

```txt
/sitemap.xml
```

Incluye:

```txt
/
/empresa
/obras-y-servicios
/proyectos
/contacto
```

### Robots

Ruta:

```txt
/robots.txt
```

Incluye `Sitemap`.

### Cache

`routeRules`:

```txt
/media/** -> public, max-age=31536000, immutable
/api/** -> no-store
```

### Core Web Vitals

Se agrego instrumentacion client-side liviana:

```txt
siscon:web-vital
```

Metricas observadas cuando el navegador lo soporta:

- LCP;
- CLS;
- INP.

Esto queda preparado para conectar PostHog, GA4, GTM u otra herramienta.

## Variables

```txt
NUXT_PUBLIC_SITE_URL=http://127.0.0.1:3000
```

En produccion debe apuntar al dominio final.

## Verificacion

```txt
npm run build
```

Compila correctamente.

Pruebas locales:

```txt
/robots.txt -> contiene Sitemap
/sitemap.xml -> contiene /obras-y-servicios
/ -> contiene canonical, og:title y JSON-LD
```

## Advertencias

El build sigue mostrando warnings no bloqueantes:

- sourcemap de `nuxt:module-preload-polyfill`;
- sourcemap de `@tailwindcss/vite`;
- deprecation warning de una dependencia Vue/Nitro.

No impiden compilar ni servir la app.

## Pendiente para QA

Recomendacion de motion/performance: mantener GSAP fuera del bundle global y usarlo solo con imports locales/lazy en secciones premium que realmente lo necesiten.

- Ejecutar Lighthouse real.
- Medir mobile throttling.
- Revisar tamaño de video hero.
- Evaluar separar o retrasar carga de formularios si afecta JS inicial.
- Reemplazar fuentes Google por self-hosted si el score lo exige.
