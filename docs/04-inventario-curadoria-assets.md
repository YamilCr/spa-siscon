# 04. Inventario y Curadoria de Assets

## Objetivo

Clasificar los assets disponibles para construir la demo web premium industrial, definiendo que usar en hero, servicios, obras/proyectos, clientes, fondos, thumbnails y material solo de referencia.

La demo debe usar assets locales al inicio, con una capa preparada para migrar a Cloudinary.

## Ubicaciones Revisadas

```txt
assets/obras-servicios/images/from-siscon
assets/obras-servicios/videos/from-siscon
assets/obras-servicios/images/external-openverse
assets/obras-servicios/images/external-web
assets/obras-servicios/docs/*.csv
```

## Manifiestos Disponibles

- `assets/obras-servicios/docs/asset-manifest.csv`
- `assets/obras-servicios/docs/external-openverse-manifest.csv`
- `assets/obras-servicios/docs/external-web-manifest.csv`
- `assets/obras-servicios/docs/external-wikimedia-downloads.csv`
- `assets/obras-servicios/docs/asset-dimensions.csv`

`asset-dimensions.csv` fue generado para tener dimensiones y peso de imagenes locales.

## Resumen de Assets

### Desde referencia Siscon

- 35 imagenes originales descargadas.
- 2 videos hero: `bg1.mp4` y `bg1.webm`.
- Logos claros/oscuros.
- Imagenes de servicios `e1` a `e7`.
- Imagenes de portfolio `04` a `09`.
- Fondos 1920x1080.
- Logos de clientes.

### Externos

Assets disponibles actualmente:

- 11 imagenes desde Openverse.
- 1 imagen util desde Wikimedia Commons.

Temas cubiertos:

- tableros electricos;
- automatizacion;
- subestacion;
- excavadoras;
- piping industrial;
- refineria;
- soldadura;
- obra civil.

## Hero

### Recomendado para demo

```txt
assets/obras-servicios/videos/from-siscon/include/media/bg1.mp4
assets/obras-servicios/videos/from-siscon/include/media/bg1.webm
assets/obras-servicios/images/from-siscon/include/media/00.jpg
```

Uso:

- video hero desktop;
- poster/fallback para mobile;
- fallback si el usuario tiene `prefers-reduced-motion`;
- fallback si el navegador bloquea autoplay.

### Alternativas de imagen hero

```txt
assets/obras-servicios/images/from-siscon/img/1920x1080/02.jpg
assets/obras-servicios/images/from-siscon/img/1920x1080/03-2.jpg
assets/obras-servicios/images/from-siscon/img/1920x1080/04.jpg
assets/obras-servicios/images/from-siscon/img/1920x1080/07.jpg
```

Uso:

- hero interno;
- separadores editoriales;
- fondos con overlay oscuro;
- fallback estatico.

## Servicios

### Recomendado desde Siscon

```txt
assets/obras-servicios/images/from-siscon/img/970x970/e1.jpg
assets/obras-servicios/images/from-siscon/img/970x970/e2.jpg
assets/obras-servicios/images/from-siscon/img/970x970/e3.jpg
assets/obras-servicios/images/from-siscon/img/970x970/e4.jpg
assets/obras-servicios/images/from-siscon/img/970x970/e5.jpg
assets/obras-servicios/images/from-siscon/img/970x970/e6.jpg
assets/obras-servicios/images/from-siscon/img/970x970/e7.jpg
```

Uso:

- cards de servicios;
- pagina Obras y Servicios;
- composiciones cuadradas;
- thumbnails de categorias.

### Complementos externos por servicio

#### Automatizacion y tableros

```txt
assets/obras-servicios/images/external-openverse/electrical-control-panel-11.jpg
assets/obras-servicios/images/external-openverse/electrical-control-panel-12.jpg
assets/obras-servicios/images/external-openverse/industrial-automation-panel-14.jpg
```

#### Piping y procesos industriales

```txt
assets/obras-servicios/images/external-openverse/industrial-piping-plant-21.jpg
assets/obras-servicios/images/external-openverse/industrial-piping-plant-22.jpg
assets/obras-servicios/images/external-openverse/oil-refinery-pipes-1.jpg
```

#### Obra civil y maquinaria

```txt
assets/obras-servicios/images/external-openverse/excavator-construction-23.jpg
assets/obras-servicios/images/external-openverse/excavator-construction-24.jpg
assets/obras-servicios/images/external-web/07-D-lmen-Baustelle-Ketteler-G-rten----2018----1892.jpg.jpg
```

#### Energia / subestaciones

```txt
assets/obras-servicios/images/external-openverse/electrical-substation-16.jpg
```

#### Soldadura

```txt
assets/obras-servicios/images/external-openverse/pipeline-welding-10.jpg
```

Nota: algunas externas son pequenas, por lo que conviene usarlas como thumbnails o apoyo, no como hero principal.

## Obras / Proyectos

### Recomendado

```txt
assets/obras-servicios/images/from-siscon/img/970x647/04.jpg
assets/obras-servicios/images/from-siscon/img/970x647/05.jpg
assets/obras-servicios/images/from-siscon/img/970x647/06.jpg
assets/obras-servicios/images/from-siscon/img/970x647/07.jpg
assets/obras-servicios/images/from-siscon/img/970x647/08.jpg
assets/obras-servicios/images/from-siscon/img/970x647/09.jpg
```

Uso:

- grid de proyectos;
- cards en Home;
- pagina Proyectos;
- galeria filtrable.

Estas imagenes tienen proporcion horizontal util para cards de proyecto y secciones editoriales.

## Clientes / Experiencia

### Logos disponibles

```txt
assets/obras-servicios/images/from-siscon/img/clients/*.png
```

Uso:

- franja de clientes;
- prueba visual en la demo;
- soporte de confianza.

Precaucion:

- validar permisos y vigencia antes de produccion;
- no usar logos si no hay autorizacion explicita;
- para demo interna, pueden ayudar a simular la seccion.

## Branding

### Logos

```txt
assets/obras-servicios/images/from-siscon/img/logo.png
assets/obras-servicios/images/from-siscon/img/logo-dark.png
```

Uso:

- header sobre fondo oscuro/claro;
- footer;
- version provisional de marca.

Precaucion:

- son imagenes pequenas: 105x28;
- para produccion conviene conseguir SVG o version vectorial.

## Fondos y Separadores

### Fondos recomendados

```txt
assets/obras-servicios/images/from-siscon/img/1920x1080/02.jpg
assets/obras-servicios/images/from-siscon/img/1920x1080/03-2.jpg
assets/obras-servicios/images/from-siscon/img/1920x1080/04.jpg
assets/obras-servicios/images/from-siscon/img/1920x1080/07.jpg
```

Uso:

- heroes internos;
- bandas de CTA;
- bloques de seguridad/calidad;
- transiciones visuales.

Regla:

- usar siempre overlay;
- evitar texto sobre zonas visualmente ruidosas;
- reservar fondos pesados para pocas secciones.

## Material Solo de Referencia

### No usar como asset final sin validar

- HTML original descargado.
- Manifiestos externos con errores.
- Descargas externas con 429/503.
- Imagenes externas con licencia que requiera atribucion si no se muestra atribucion.
- Logos de clientes si no existe permiso.
- Assets pequenos como hero.

### Archivos a revisar antes de produccion

```txt
assets/obras-servicios/docs/external-openverse-manifest.csv
assets/obras-servicios/docs/external-wikimedia-downloads.csv
```

## Assets que Requieren Atribucion

Las imagenes externas de Openverse/Wikimedia pueden tener licencias:

- CC BY;
- CC BY-SA;
- Public domain;
- CC0;
- otras variantes segun fuente.

Antes de publicar:

1. Revisar el manifiesto correspondiente.
2. Confirmar licencia y autor.
3. Mostrar atribucion si corresponde.
4. Reemplazar por assets propios si la atribucion no encaja con la experiencia premium.

## Optimizaciones para Cloudinary

### Imagenes

Al migrar a Cloudinary:

- generar versiones responsive;
- servir `f_auto,q_auto`;
- usar AVIF/WebP cuando corresponda;
- definir `width` y `height`;
- usar crop controlado por tipo de componente;
- crear thumbnails para cards;
- crear versiones hero con overlay o tratamiento visual si hace falta.

### Videos

Para el hero:

- subir `bg1.mp4` como video principal;
- generar poster dedicado;
- usar bitrate moderado;
- limitar autoplay a desktop o conexiones adecuadas;
- usar `preload="metadata"` o estrategia controlada;
- servir fallback estatico en mobile;
- respetar `prefers-reduced-motion`.

## Decision para la Demo

### Usar en primera version

- Video hero desde `videos/from-siscon`.
- Poster `include/media/00.jpg`.
- Servicios desde `970x970/e1-e7`.
- Proyectos desde `970x647/04-09`.
- Fondos desde `1920x1080`.
- Externas para reforzar tableros, piping, subestacion, excavadoras y soldadura.

### Evitar en primera version

- Dependencia real de Cloudinary.
- Galerias demasiado pesadas.
- Uso excesivo de video.
- Logos de clientes como elemento central.
- Imagenes externas sin revisar licencia para produccion.

## Proxima Accion Tecnica

Cuando lleguemos al scaffold:

1. Copiar assets seleccionados a `public/media`.
2. Mantener estructura por tipo: `hero`, `services`, `projects`, `backgrounds`, `logos`, `clients`.
3. Crear `data/media.ts` con objetos `MediaAsset`.
4. Crear helper `useMedia()` para resolver local ahora y Cloudinary despues.

