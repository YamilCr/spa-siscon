# 15. Deploy de Prueba

## Recomendacion

Para esta demo, la recomendacion principal es **Vercel**.

Motivos:

- Nuxt 4/Nitro tiene integracion de Vercel con cero configuracion.
- Mantiene SSR y endpoints server, incluido `/api/contact`.
- Genera preview deployments por branch o pull request.
- La experiencia de variables de entorno, dominios y rollback es simple para una demo comercial.
- Es el camino mas rapido para mostrar la web a un cliente sin introducir complejidad operativa.

Fuente: la documentacion oficial de Nuxt indica que Vercel detecta Nitro y aplica la configuracion correcta automaticamente.

## Configuracion Recomendada: Vercel

Build command:

```bash
npm run build
```

Install command:

```bash
npm install
```

Output:

- No configurar manualmente.
- Vercel detecta Nuxt/Nitro y usa el output correspondiente.

Node:

```txt
22.12.0
```

Archivos preparados:

- `.node-version`
- `.env.production.example`
- `package.json` con `engines.node`

Variables de entorno:

```txt
NUXT_PUBLIC_SITE_URL=https://siscon-premium-demo.vercel.app

NUXT_PUBLIC_CLOUDINARY_ENABLED=false
NUXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
NUXT_PUBLIC_CLOUDINARY_DEFAULT_IMAGE_QUALITY=auto

NUXT_PUBLIC_SANITY_ENABLED=false
NUXT_PUBLIC_SANITY_PROJECT_ID=
NUXT_PUBLIC_SANITY_DATASET=production
NUXT_PUBLIC_SANITY_API_VERSION=2026-07-09
NUXT_PUBLIC_SANITY_USE_CDN=true

CRM_WEBHOOK_URL=
```

Cuando se conecten servicios reales:

- activar `NUXT_PUBLIC_CLOUDINARY_ENABLED=true`;
- completar `NUXT_PUBLIC_CLOUDINARY_CLOUD_NAME`;
- activar `NUXT_PUBLIC_SANITY_ENABLED=true`;
- completar `NUXT_PUBLIC_SANITY_PROJECT_ID`;
- cargar `CRM_WEBHOOK_URL` como variable privada, no publica.

## Alternativas Evaluadas

### Netlify

Buena alternativa si el equipo prefiere Netlify Forms, Edge Functions o un flujo Jamstack clasico.

Configuracion esperada:

```bash
npm run build
```

Publish directory:

```txt
dist
```

Notas:

- Nuxt auto-detecta el entorno Netlify y genera una version optimizada del server.
- Para Edge Functions se puede usar `SERVER_PRESET=netlify_edge`.

### Cloudflare Pages

Interesante si el objetivo final es edge global, Workers, R2 o ecosistema Cloudflare.

Configuracion SSR:

```bash
nuxt build
```

Configuracion static:

```bash
nuxt generate
```

Notas:

- Nuxt auto-detecta Cloudflare Pages cuando se usa integracion Git.
- Para direct upload se puede compilar con `nuxi build --preset=cloudflare_pages`.
- Requiere mas atencion si se decide usar SSR edge y reglas de rutas.

## Headers, Cache y Redirects

La app ya usa `routeRules` en `nuxt.config.ts`:

- `/media/**`: cache publico de larga duracion.
- `/api/**`: `no-store`.

Por ahora no hace falta agregar redirects.

Para produccion real, revisar:

- canonical final en `NUXT_PUBLIC_SITE_URL`;
- dominio definitivo;
- redireccion `www`/non-`www`;
- politicas de seguridad adicionales segun hosting;
- cache de assets de Cloudinary cuando se active CDN real.

## Checklist de Deploy

1. Subir el proyecto a GitHub/GitLab/Bitbucket.
2. Importar el repo en Vercel.
3. Confirmar Node `22.12.0`.
4. Configurar variables de entorno desde `.env.production.example`.
5. Ejecutar primer preview deploy.
6. Abrir URL del preview y correr QA:

```bash
$env:QA_BASE_URL="https://preview-url.vercel.app"; npm run qa:e2e
```

7. Validar:
   - rutas principales;
   - formulario;
   - imagenes y video hero;
   - mobile;
   - SEO metadata;
   - sitemap y robots;
   - consola sin errores.

8. Configurar dominio definitivo cuando el cliente apruebe la preview.

## Validacion Local

Comandos ejecutados en este paso:

```bash
npm run build
```

Build local: exitoso.

## Estado

Paso 15 completado. El proyecto queda listo para importarse en Vercel como deploy de prueba.

## Fuentes

- Nuxt Deploy Vercel: https://nuxt.com/deploy/vercel
- Nuxt Deploy Netlify: https://nuxt.com/deploy/netlify
- Nuxt Deploy Cloudflare: https://nuxt.com/deploy/cloudflare
