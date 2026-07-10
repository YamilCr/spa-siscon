# 07. Scaffold del Proyecto Nuxt

## Resultado

Se creo el scaffold funcional de la demo web premium con:

- Nuxt 4.4.8;
- Vue 3.5;
- TypeScript;
- Tailwind CSS 4 mediante `@tailwindcss/vite`;
- GSAP;
- Motion for Vue (`motion-v`);
- estructura `app/`;
- data mock tipada;
- assets locales servidos desde `public/media`;
- paginas principales;
- SEO base;
- build verificado.

## Estructura Implementada

```txt
app/
  assets/css/main.css
  components/
    cards/
    layout/
    sections/
    ui/
  composables/
  data/
  layouts/
  pages/
  plugins/
  types/
  utils/
public/
  media/
    backgrounds/
    clients/
    external/
    hero/
    logos/
    projects/
    services/
```

## Dependencias

```txt
nuxt
vue
tailwindcss
@tailwindcss/vite
gsap
motion-v
zod
```

## Paginas Creadas

```txt
/
/empresa
/obras-y-servicios
/proyectos
/contacto
```

## Componentes Base

```txt
AppHeader
AppFooter
AppButton
SectionHeader
MediaImage
MediaVideo
HeroIndustrial
ValuePillars
ServicesGrid
FeaturedProjects
FinalCta
ServiceCard
ProjectCard
```

## Data Mock

```txt
app/data/media.ts
app/data/site.ts
app/data/services.ts
app/data/projects.ts
app/data/sectors.ts
```

## Tipos

```txt
app/types/content.ts
app/types/media.ts
```

## Verificacion

```txt
npm install
npm run build
```

El build compila correctamente.

## Servidor Local

La demo queda disponible en:

```txt
http://127.0.0.1:3000/
```

## Notas

- El proyecto usa assets locales por ahora.
- Cloudinary queda preparado a nivel conceptual mediante `MediaAsset` y `useMedia()`.
- Sanity queda preparado para integrarse luego sin cambiar componentes principales.
- GSAP queda como dependencia premium para motion avanzado, pero se recomienda usarlo con imports locales/lazy en componentes concretos, no como plugin global.
- El formulario de contacto esta maquetado; validacion, endpoint, anti-spam y CRM quedan para pasos posteriores.
