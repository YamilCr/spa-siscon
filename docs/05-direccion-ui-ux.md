# 05. Direccion UI/UX

## Objetivo

Definir una direccion UI/UX profesional para la demo web premium de Siscon, orientada a una empresa de obras y servicios industriales.

La interfaz debe comunicar ingenieria, seguridad, capacidad operativa y confianza B2B. Debe sentirse moderna y premium, pero no decorativa ni generica.

## Principios de Experiencia

### 1. Claridad antes que espectacularidad

El usuario debe entender rapidamente:

- que hace la empresa;
- para que sectores trabaja;
- que capacidades tecnicas tiene;
- como pedir una cotizacion o contacto tecnico.

### 2. Evidencia antes que promesa

La UI debe mostrar activos concretos:

- imagenes reales de obras;
- categorias de servicios;
- capacidades tecnicas;
- procesos;
- seguridad;
- experiencia.

### 3. Densidad controlada

El publico B2B industrial valora informacion clara. La web puede ser visualmente sofisticada sin vaciar demasiado las pantallas.

### 4. Motion funcional

Las animaciones deben guiar lectura, jerarquia y foco. No deben competir con el contenido.

### 5. Mobile como flujo comercial

En mobile, el usuario debe poder:

- entender la propuesta;
- explorar servicios;
- ver evidencia;
- contactar rapido.

## Sistema Visual

### Estilo General

```txt
Industrial premium
Sobrio
Tecnico
Editorial
De alto contraste
Con imagen real como protagonista
```

### Sensacion de marca

- precision;
- estructura;
- seguridad;
- escala;
- tecnologia aplicada;
- experiencia en campo.

## Paleta de Colores

Evitar una interfaz dominada por un solo azul oscuro. La paleta debe combinar base industrial neutra, acentos energeticos y superficies claras para lectura.

### Tokens sugeridos

```txt
ink-950:        #0B1117
ink-900:        #111A22
steel-800:      #24313D
steel-700:      #334554
steel-500:      #647684
zinc-200:       #D8DEE3
zinc-100:       #EEF2F5
white:          #FFFFFF
signal-500:     #F5A524
signal-600:     #D98712
electric-500:   #2EA8FF
success-500:    #2FBF71
danger-500:     #D94A38
```

### Uso

- Fondos principales: `ink-950`, `white`, `zinc-100`.
- Textos principales en dark: `white`, `zinc-100`.
- Textos principales en light: `ink-950`, `steel-800`.
- Acento primario: `signal-500`.
- Acento tecnico secundario: `electric-500`.
- Estados positivos: `success-500`.
- Errores: `danger-500`.

### Regla de aplicacion

- No abusar de gradientes.
- No usar fondos decorativos de orbes o blobs.
- Usar acentos en CTAs, lineas, indicadores y hover.
- Mantener fondos de seccion como bandas limpias.

## Tipografia

### Recomendacion

```txt
Titulos: Space Grotesk, Sora o Archivo
Texto: Inter, Source Sans 3 o IBM Plex Sans
Datos tecnicos: IBM Plex Mono o JetBrains Mono
```

Para la demo:

```txt
Titulos: Sora
Texto: Inter
Datos: IBM Plex Mono
```

### Jerarquia

```txt
Hero title: 48-72px desktop, 38-44px mobile
Page title: 40-56px desktop, 34-40px mobile
Section title: 32-44px desktop, 28-34px mobile
Card title: 18-24px
Body: 16-18px
Small/meta: 12-14px
```

No escalar tipografia con viewport width. Usar clases responsive de Tailwind.

## Layout

### Contenedor

```txt
max-width: 1200px o 1280px
padding mobile: 20px
padding tablet: 32px
padding desktop: 48px
```

### Secciones

- Usar bandas full-width.
- Contenido interno contenido por max-width.
- Evitar cards dentro de cards.
- Reservar cards para elementos repetidos: servicios, proyectos, capacidades.
- Alternar secciones dark/light para ritmo y legibilidad.

### Grillas

```txt
Servicios desktop: 3 columnas
Servicios tablet: 2 columnas
Servicios mobile: 1 columna

Proyectos desktop: grilla editorial 2/3 columnas
Proyectos mobile: 1 columna

Capacidades: lista densa o grilla 2/4
```

### Ritmo vertical

```txt
Secciones principales: 88-128px desktop
Secciones mobile: 64-88px
Entre titulo y contenido: 28-48px
Entre cards: 16-24px
```

## Header

### Desktop

- Sticky.
- Transparente sobre hero.
- Fondo oscuro/translucido al hacer scroll.
- Logo a la izquierda.
- Navegacion centrada o derecha.
- CTA visible a la derecha.

### Mobile

- Header compacto.
- Boton de menu iconico.
- Panel full-screen o drawer simple.
- CTA destacado dentro del panel.
- Links con altura tactil comoda.

### Estados

- Hover con linea fina o color de acento.
- Focus visible.
- Active route claramente marcada.

## Botones

### Variantes

```txt
primary: fondo signal-500, texto ink-950
secondary: borde claro/oscuro, fondo transparente
ghost: texto + icono
dark: fondo ink-950, texto white
```

### Forma

- Radio bajo: 4px o 6px.
- Altura minima: 44px.
- Padding horizontal generoso.
- Icono de flecha cuando indica navegacion.

### Reglas

- CTA primario debe ser muy claro.
- No usar demasiadas variantes en la misma seccion.
- Focus accesible con outline visible.

## Cards

### ServiceCard

Debe incluir:

- imagen estable;
- categoria o eyebrow;
- titulo;
- descripcion breve;
- lista corta de capacidades o CTA;
- hover sutil.

Estilo:

- borde 1px;
- radio 6px;
- fondo `white` o `ink-900`;
- imagen con aspect ratio fijo.

### ProjectCard

Debe incluir:

- imagen horizontal;
- sector;
- titulo;
- alcance;
- tags de servicio.

Puede tener composicion mas editorial que la card de servicio.

### CapabilityCard

Debe ser densa:

- icono o indicador tecnico;
- titulo corto;
- descripcion de una linea;
- sin imagen salvo que aporte.

## Imagenes y Videos

### Hero Video

- Full-bleed.
- Overlay oscuro.
- Texto encima, no dentro de card.
- Poster obligatorio.
- Fallback mobile.
- No bloquear lectura con video demasiado claro o ruidoso.

### Imagenes de servicios

- Aspect ratio fijo.
- Crops consistentes.
- Alt text real.
- Lazy loading salvo imagenes above the fold.

### Imagenes externas

- Usar como soporte visual.
- Revisar licencias antes de produccion.
- No usarlas como eje de marca final si requieren atribucion visible incompatible con layout premium.

## Formularios

### Estilo

- Campos grandes.
- Labels siempre visibles.
- Ayuda contextual breve.
- Estados de error claros.
- Boton primario al final.

### Campos

- Nombre y apellido.
- Empresa.
- Email.
- Telefono.
- Tipo de servicio.
- Ubicacion.
- Plazo.
- Mensaje.

### UX

- No pedir demasiados datos en el primer contacto.
- Agrupar campos relacionados.
- En mobile, una sola columna.
- En desktop, usar dos columnas para datos cortos.

## Componentes Reutilizables

### UI base

```txt
AppButton
SectionHeader
SectionEyebrow
MediaImage
MediaVideo
StatItem
TagPill
InputField
TextareaField
SelectField
```

### Secciones

```txt
HeroIndustrial
ValuePillars
ServicesGrid
CapabilitiesBand
FeaturedProjects
SafetyQuality
SectorList
ClientStrip
FinalCta
ContactFormSection
```

## Estados Interactivos

### Hover

- Transform muy leve: `translateY(-2px)` maximo.
- Cambio de borde/acento.
- Imagen con scale sutil `1.03`.
- Duracion 200-300ms.

### Focus

- Outline visible.
- No depender solo de color.

### Loading

- Skeleton simple para CMS futuro.
- No usar spinners grandes en contenido editorial.

### Empty states

- Mensajes sobrios.
- Evitar humor o tono informal en interfaz.

## Responsive

### Mobile

- Priorizar CTA.
- Hero con fallback imagen.
- No usar video pesado si compromete carga.
- Servicios en una columna.
- Grillas convertidas en listas.
- Texto max-width corto para lectura.

### Tablet

- Grillas de 2 columnas.
- Header desktop si el ancho lo permite.
- Cards con imagenes consistentes.

### Desktop

- Mayor densidad de contenido.
- Hero con video.
- Grillas 3 columnas.
- Bloques editoriales con imagen lateral solo cuando aporte.

## Accesibilidad

### Basico obligatorio

- Contraste AA.
- Focus visible.
- Labels en formularios.
- Alt text en imagenes.
- Botones con nombres claros.
- No depender solo de animaciones.
- Respetar `prefers-reduced-motion`.
- Orden semantico de headings.

### Semantica

- Un `h1` por pagina.
- Secciones con headings claros.
- Cards con estructura navegable.
- Links reales para navegacion.
- Botones solo para acciones.

## SEO Visual y Contenido

La UI debe facilitar:

- titulos claros por pagina;
- secciones con texto indexable;
- imagenes con alt descriptivo;
- CTAs no ambiguos;
- contenido de servicios suficientemente especifico.

## Direccion por Pagina

### Home

Debe sentirse como un dashboard comercial editorial:

- hero fuerte;
- servicios visibles rapido;
- capacidades con datos concretos;
- proyectos como evidencia;
- CTA claro.

### Obras y Servicios

Debe ser mas densa y tecnica:

- menos dramatica que home;
- mas contenido escaneable;
- cards y bloques por categoria;
- imagenes al servicio de la explicacion.

### Empresa

Mas institucional:

- tonos sobrios;
- texto editorial;
- imagenes de campo;
- seguridad y metodologia.

### Proyectos

Mas visual:

- grilla fuerte;
- filtros simples;
- tags tecnicos;
- imagen como evidencia.

### Contacto

Mas utilitaria:

- formulario claro;
- datos visibles;
- minima distraccion;
- CTA WhatsApp/email.

## Reglas Tailwind Iniciales

### Bordes

```txt
rounded-sm / rounded-md
No usar rounded-2xl o superiores salvo excepcion justificada
```

### Sombras

```txt
Usar sombras discretas o ninguna
Preferir border + background
```

### Fondos

```txt
bg-ink-950
bg-white
bg-zinc-100
bg-steel-900
```

### Texto

```txt
tracking-normal
No usar letter-spacing negativo
Line-height amplio en body
Line-height compacto en headings
```

## Decision para la Demo

La demo debe empezar con:

- home visualmente fuerte;
- header y footer completos;
- sistema de botones/cards estable;
- servicios y proyectos con assets reales;
- formulario preparado;
- diseño mobile cuidado desde el primer sprint;
- motion leve y progresivo.

El objetivo visual no es impresionar con efectos, sino demostrar que la empresa tiene escala, metodo y criterio tecnico.

