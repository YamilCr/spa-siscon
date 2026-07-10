# 10. Integracion Cloudinary

## Resultado

Se implemento una capa de abstraccion para Cloudinary sin romper la demo local.

La app sigue usando assets locales por defecto, pero ya puede resolver URLs Cloudinary cuando se activen las variables de entorno y se carguen `cloudinaryId` en los assets.

## Archivos Actualizados

```txt
app/types/media.ts
app/composables/useMedia.ts
app/components/ui/MediaImage.vue
app/components/ui/MediaVideo.vue
app/data/media.ts
nuxt.config.ts
```

## Archivos Nuevos

```txt
.env.example
```

## Variables de Entorno

```txt
NUXT_PUBLIC_CLOUDINARY_ENABLED=false
NUXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
NUXT_PUBLIC_CLOUDINARY_DEFAULT_IMAGE_QUALITY=auto
```

## Tipos Agregados

`MediaAsset` ahora soporta:

```txt
cloudinaryId
cloudinaryPosterId
resourceType
transformations
```

Y transformaciones:

```txt
width
height
crop
gravity
quality
format
```

## Comportamiento

### Modo local

Cuando `NUXT_PUBLIC_CLOUDINARY_ENABLED=false` o falta `NUXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, los componentes usan:

```txt
asset.src
asset.poster
```

### Modo Cloudinary

Cuando Cloudinary esta activo, `useMedia()` genera URLs como:

```txt
https://res.cloudinary.com/{cloudName}/{resourceType}/upload/{transform}/{cloudinaryId}
```

## Componentes

### `MediaImage`

Ahora resuelve:

- `src`;
- `srcset`;
- `sizes`;
- `width`;
- `height`;
- `loading`;
- `decoding="async"`.

### `MediaVideo`

Ahora resuelve:

- video source;
- poster;
- preload configurable;
- fallback local si Cloudinary no esta activo.

## Decision Tecnica

No se instalo `@nuxtjs/cloudinary` en esta etapa.

Motivo:

- la demo no debe depender de credenciales reales;
- la abstraccion propia evita acoplar componentes a un proveedor;
- se puede instalar el modulo luego si aporta componentes o carga avanzada;
- el fallback local permite desarrollo estable.

## Verificacion

```txt
npm run build
```

El build compila correctamente con Cloudinary apagado.

## Proximo Paso Para Produccion

1. Crear cuenta/proyecto Cloudinary.
2. Subir assets curados.
3. Definir naming convention, por ejemplo:

```txt
siscon/hero/bg1
siscon/hero/poster
siscon/services/piping
siscon/projects/bombas-despacho
```

4. Cambiar assets seleccionados a `provider: 'cloudinary'`.
5. Setear:

```txt
NUXT_PUBLIC_CLOUDINARY_ENABLED=true
NUXT_PUBLIC_CLOUDINARY_CLOUD_NAME=...
```

6. Verificar Lighthouse y peso de imagen/video.

