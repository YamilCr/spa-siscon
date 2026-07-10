# 02. Arquitectura del Sitio

## Objetivo de Arquitectura

Definir una estructura clara para una web premium industrial, preparada para Nuxt 4, contenido editable, media optimizada, motion design y futura integracion con CRM/analytics.

La arquitectura debe permitir construir primero una demo con datos mock y assets locales, pero sin cerrar la puerta a Sanity/Strapi, Cloudinary y deploy productivo.

## Sitemap

```txt
/
/empresa
/obras-y-servicios
/proyectos
/contacto
```

### Rutas futuras opcionales

```txt
/proyectos/[slug]
/obras-y-servicios/[slug]
/sectores/[slug]
/legal/privacidad
```

Para la demo inicial conviene implementar solo las cinco rutas principales. Los slugs quedan preparados en el modelo de datos.

## Navegacion Principal

### Desktop

```txt
Logo
Empresa
Obras y Servicios
Proyectos
Contacto
CTA: Solicitar cotizacion
```

### Mobile

```txt
Logo
Menu button
Panel mobile:
- Empresa
- Obras y Servicios
- Proyectos
- Contacto
- Solicitar cotizacion
```

### Comportamiento

- Header sticky con cambio sutil al hacer scroll.
- CTA siempre visible en desktop.
- CTA destacado dentro del panel mobile.
- Navegacion simple, sin mega menu en la demo inicial.
- Anchor links internos solo si ayudan en mobile.

## Estructura de Paginas

## Home `/`

Objetivo: presentar la empresa, comunicar valor rapidamente y llevar al usuario hacia servicios/contacto.

### Secciones

1. **Hero industrial**
   - Video o imagen de fondo.
   - Headline principal.
   - Subheadline.
   - CTA primario: Solicitar cotizacion.
   - CTA secundario: Ver obras y servicios.
   - Indicadores breves: seguridad, experiencia, respuesta tecnica.

2. **Propuesta de valor**
   - Texto editorial corto.
   - 3 pilares: Ingenieria, ejecucion, mantenimiento.

3. **Servicios destacados**
   - Cards compactas con imagen, titulo, descripcion y link.
   - Mostrar 6 o 7 servicios principales.

4. **Capacidades tecnicas**
   - Bloque denso y escaneable.
   - Piping, electricidad, instrumentacion, montaje, obra civil, mantenimiento.

5. **Obras / proyectos destacados**
   - Galeria editorial de 3 a 4 proyectos.
   - Imagen, sector, alcance, servicio.

6. **Seguridad y calidad**
   - Mensaje institucional.
   - Checklist de criterios operativos.

7. **Sectores atendidos**
   - Oil & gas, energia, mineria, industria, infraestructura.

8. **Clientes / experiencia**
   - Logos si estan disponibles y son adecuados.
   - Alternativa: texto de confianza sin logos.

9. **CTA final**
   - Bloque comercial directo.
   - Contacto tecnico o solicitud de cotizacion.

10. **Footer**
   - Datos institucionales.
   - Navegacion.
   - Contacto.
   - Legal minimo.

## Empresa `/empresa`

Objetivo: construir confianza y explicar quienes son.

### Secciones

1. Hero interno con imagen sobria.
2. Historia y posicionamiento.
3. Metodologia de trabajo.
4. Seguridad, calidad y cumplimiento.
5. Equipo y capacidad operativa.
6. Cobertura y sectores.
7. CTA hacia contacto.

## Obras y Servicios `/obras-y-servicios`

Objetivo: explicar con claridad la oferta tecnica.

### Secciones

1. Hero interno.
2. Introduccion editorial.
3. Listado de servicios.
4. Detalle por categoria.
5. Capacidades transversales.
6. Seguridad en ejecucion.
7. CTA de cotizacion.

### Servicios Base

- Obras civiles e industriales.
- Piping.
- Montaje electromecanico.
- Instrumentacion.
- Automatizacion y tableros.
- Mantenimiento industrial.
- Energia y servicios complementarios.

## Proyectos `/proyectos`

Objetivo: mostrar evidencia y material visual.

### Secciones

1. Hero interno.
2. Filtros simples por servicio/sector.
3. Grilla de proyectos.
4. Proyectos destacados.
5. CTA para conversar sobre una obra similar.

### Para la demo

Usar proyectos mock basados en los tipos de imagenes disponibles:

- piping;
- soldadura;
- tableros;
- obra civil;
- maquinaria;
- subestacion;
- mantenimiento.

## Contacto `/contacto`

Objetivo: convertir visitas en consultas comerciales.

### Secciones

1. Hero corto.
2. Formulario B2B.
3. Datos de contacto.
4. CTA WhatsApp.
5. Ubicacion o cobertura.
6. Preguntas frecuentes breves.

### Campos del formulario

- Nombre y apellido.
- Empresa.
- Email.
- Telefono.
- Tipo de servicio.
- Ubicacion de la obra o planta.
- Plazo estimado.
- Mensaje.

## Componentes Globales

```txt
components/
  layout/
    AppHeader.vue
    AppFooter.vue
    MobileMenu.vue
  ui/
    AppButton.vue
    SectionEyebrow.vue
    SectionHeader.vue
    MediaImage.vue
    MediaVideo.vue
    StatItem.vue
    TagPill.vue
  sections/
    HeroIndustrial.vue
    ValuePillars.vue
    ServicesGrid.vue
    CapabilitiesBand.vue
    FeaturedProjects.vue
    SafetyQuality.vue
    SectorList.vue
    ClientStrip.vue
    FinalCta.vue
  cards/
    ServiceCard.vue
    ProjectCard.vue
    CapabilityCard.vue
```

## Estructura Nuxt Recomendada

```txt
app/
  assets/
    css/
      main.css
  components/
  composables/
    useMedia.ts
    useNavigation.ts
    useReducedMotion.ts
  data/
    site.ts
    services.ts
    projects.ts
    sectors.ts
  layouts/
    default.vue
  pages/
    index.vue
    empresa.vue
    obras-y-servicios.vue
    proyectos.vue
    contacto.vue
  types/
    content.ts
    media.ts
  utils/
    media.ts
public/
  media/
    images/
    videos/
```

En Nuxt puede usarse la estructura raiz equivalente si el scaffold lo genera sin carpeta `app/`. La decision final se toma al crear el proyecto.

## Modelos de Contenido Editables

Estos modelos deben existir primero como TypeScript mocks y luego mapearse a Sanity o Strapi.

### SiteSettings

```txt
- siteName
- tagline
- logo
- logoDark
- contactEmail
- phone
- whatsapp
- address
- socialLinks
- defaultSeo
```

### NavigationItem

```txt
- label
- href
- isPrimary
- order
```

### Page

```txt
- title
- slug
- seo
- hero
- sections
```

### Hero

```txt
- eyebrow
- title
- subtitle
- primaryCta
- secondaryCta
- media
- stats
```

### Service

```txt
- title
- slug
- summary
- description
- category
- capabilities
- benefits
- media
- featured
- order
```

### Project

```txt
- title
- slug
- summary
- sector
- serviceRefs
- location
- year
- scope
- result
- mediaGallery
- featured
```

### Sector

```txt
- title
- slug
- summary
- icon
- media
```

### MediaAsset

```txt
- id
- provider: local | cloudinary
- src
- alt
- width
- height
- poster
- type: image | video
- attribution
- license
```

### Seo

```txt
- title
- description
- ogImage
- canonical
- noIndex
```

## CTAs Principales

### Primarios

- Solicitar cotizacion.
- Hablar con un asesor tecnico.
- Enviar consulta.

### Secundarios

- Ver obras y servicios.
- Ver proyectos.
- Conocer la empresa.

### Ubicacion de CTAs

- Hero home.
- Header desktop.
- Menu mobile.
- Final de cada pagina.
- Cards de servicios cuando aplique.
- Pagina de contacto.

## Prioridades Mobile

1. Hero debe cargar rapido y no depender exclusivamente del video.
2. CTA principal visible sin scroll excesivo.
3. Servicios deben ser escaneables en una columna.
4. Imagenes deben mantener proporciones estables.
5. Header mobile debe ser simple y robusto.
6. Formulario debe tener campos grandes y claros.
7. Animaciones deben reducirse en dispositivos lentos o con `prefers-reduced-motion`.
8. No usar fondos pesados en todas las secciones.

## Preparacion para Cloudinary

Desde el inicio, los componentes no deben consumir rutas crudas por todos lados.

Usar una abstraccion:

```txt
MediaAsset -> useMedia() -> MediaImage / MediaVideo
```

La demo puede resolver `provider: local`; produccion puede resolver `provider: cloudinary`.

## Preparacion para CMS

La UI debe leer desde data mock tipada:

```txt
data/site.ts
data/services.ts
data/projects.ts
data/sectors.ts
```

Luego esos datos se reemplazan por queries del CMS sin reescribir componentes.

## Preparacion para Motion

Cada seccion debe poder animarse sin mezclar logica de animacion con contenido.

Estrategia:

- atributos o refs por seccion;
- composable `useRevealMotion`;
- GSAP para secuencias complejas;
- Motion for Vue para microinteracciones;
- fallback sin animacion.

## Resultado Esperado

Esta arquitectura deja lista la implementacion de una demo premium con:

- rutas claras;
- navegacion simple;
- componentes reutilizables;
- modelos editables;
- media desacoplada;
- contenido mock reemplazable por CMS;
- base preparada para Cloudinary, analytics, CRM y deploy.

