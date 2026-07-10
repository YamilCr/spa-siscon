# 06. Sistema de Motion Design

## Objetivo

Definir un sistema de motion design para la web premium industrial de Siscon usando:

- GSAP;
- ScrollTrigger;
- Motion for Vue.

Las animaciones deben reforzar jerarquia, lectura, precision y confianza. No deben sentirse como efectos decorativos.

## Principios de Animacion

### 1. Movimiento con funcion

Cada animacion debe cumplir una funcion:

- revelar jerarquia;
- guiar lectura;
- conectar secciones;
- reforzar escala industrial;
- indicar interaccion;
- mejorar percepcion de calidad.

### 2. Sobriedad industrial

El motion debe sentirse preciso y controlado.

Evitar:

- rebotes caricaturescos;
- rotaciones gratuitas;
- parallax excesivo;
- delays largos;
- animaciones en todos los elementos;
- efectos que tapen contenido.

### 3. Performance como restriccion

Animar preferentemente:

- `opacity`;
- `transform`;
- `clip-path` solo con cuidado;
- variables ya calculadas.

Evitar animar:

- `width`;
- `height`;
- `top`;
- `left`;
- `box-shadow` pesado;
- filtros complejos;
- blur en movimiento continuo.

### 4. Accesibilidad primero

Respetar `prefers-reduced-motion`.

Si el usuario reduce movimiento:

- desactivar ScrollTrigger complejo;
- evitar parallax;
- mantener contenido visible;
- usar transiciones instantaneas o fades minimos.

## Reparto de Responsabilidades

### GSAP

Usar para:

- hero timeline;
- secuencias por seccion;
- ScrollTrigger;
- reveals escalonados;
- animacion de contadores si se implementan;
- transiciones complejas de galeria.

### ScrollTrigger

Usar para:

- reveals al entrar en viewport;
- progress visual sutil;
- cambios de header al hacer scroll;
- activacion de bandas/secciones.

No usar para:

- animar cada elemento pequeno;
- bloquear scroll;
- scrollytelling pesado en la demo inicial.

### Motion for Vue

Usar para:

- microinteracciones;
- hover/tap;
- menu mobile;
- entrada/salida de paneles;
- cards;
- botones;
- estados de formulario.

## Elementos que se Animan

### Header

- Transicion de transparente a fondo oscuro/translucido.
- Logo y nav mantienen posicion estable.
- CTA puede ganar contraste al hacer scroll.

Duracion:

```txt
200-300ms
```

### Hero

Animar:

- eyebrow;
- headline;
- subheadline;
- CTAs;
- stats;
- overlay inicial;
- video/image scale muy sutil.

No animar:

- layout completo;
- altura del hero;
- texto con efectos que dificulten lectura.

### Secciones

Animar:

- `SectionEyebrow`;
- titulo;
- texto introductorio;
- grilla de cards con stagger;
- imagen lateral si existe.

### Cards

Animar:

- entrada con fade + translateY pequeno;
- hover con elevacion minima;
- imagen con scale controlado;
- borde/acento.

### Galeria / Proyectos

Animar:

- entrada de grilla;
- filtros con fade corto;
- hover de imagen;
- tags con stagger leve.

### Formularios

Animar:

- focus states;
- errores con fade/slide minimo;
- success state;
- loading state.

No usar animaciones agresivas de error.

## Elementos que No se Animan

- Parrafos largos completos linea por linea.
- Footer entero con efectos complejos.
- Logos de clientes de forma llamativa.
- Formularios al punto de afectar usabilidad.
- Imagenes pesadas en mobile.
- Backgrounds con parallax continuo en mobile.
- Elementos debajo del fold si no aportan jerarquia.

## Curvas y Timing

### Easing base

```txt
easeOut: power3.out
easeInOut: power2.inOut
sharp: power4.out
```

### Duraciones

```txt
Microinteracciones: 150-250ms
Cards/reveals: 450-650ms
Hero timeline: 900-1400ms total
Menu mobile: 250-350ms
Galeria/filtros: 250-450ms
```

### Distancias

```txt
Reveal vertical mobile: 16-20px
Reveal vertical desktop: 24-32px
Hero text: 20-36px
Card hover: -2px maximo
Image scale hover: 1.02-1.04
```

## Transiciones por Seccion

### Bandas dark/light

Al entrar una seccion:

- fondo ya existe, no se anima el color completo;
- titulo aparece primero;
- contenido aparece con stagger;
- imagen aparece con delay pequeno.

### Secciones con grilla

Orden:

1. eyebrow;
2. titulo;
3. descripcion;
4. cards con stagger de 60-90ms.

### Secciones editoriales

Orden:

1. imagen con fade/scale minimo;
2. texto principal;
3. lista o CTAs.

## Hero Timeline

### Secuencia desktop

```txt
0ms: overlay estabilizado sobre video
100ms: eyebrow fade + y
250ms: headline fade + y
450ms: subheadline fade + y
650ms: CTAs fade + y
800ms: stats fade + y stagger
```

### Video

- El video no debe depender de animacion para verse.
- Puede tener scale inicial `1.04 -> 1` durante 1400ms.
- Overlay siempre debe garantizar contraste.

### Mobile

- Preferir poster estatico o video no prioritario.
- Hero content debe aparecer rapido.
- Evitar timelines largos.

## Reveals de Contenido

### Patron base

```txt
from:
  opacity: 0
  y: 24

to:
  opacity: 1
  y: 0
  duration: 0.55
  ease: power3.out
```

### Stagger

```txt
cards: 0.06-0.09
stats: 0.08
tags: 0.04
```

### Trigger

```txt
start: top 82%
once: true
```

Para demo inicial, usar reveals una sola vez. Evita reanimar todo al subir/bajar.

## Cards

### Entrada

- opacity 0 -> 1;
- y 24 -> 0;
- stagger corto;
- sin cambio de escala al entrar.

### Hover

```txt
card:
  y: -2
  borderColor: accent

image:
  scale: 1.03

duration:
  200-300ms
```

### Mobile

- Sin hover.
- Tap states simples.
- Mantener cards estables.

## Menu Mobile

Usar Motion for Vue.

### Entrada

- panel opacity 0 -> 1;
- y o x pequeno;
- links con stagger breve;
- CTA entra al final.

### Salida

- duracion corta;
- no bloquear interaccion;
- focus trap si se implementa como modal.

## Galeria y Filtros

### Filtros

- Botones/tabs con estado activo claro.
- Cambio de filtro con fade corto.
- No usar animaciones de layout complejas en primera version.

### Imagenes

- Hover con scale leve.
- Caption aparece con fade.
- Tags siempre visibles o semivisibles; no esconder datos criticos.

## Formularios

### Focus

- borde/acento;
- label estable;
- sin mover layout.

### Error

- mensaje aparece con fade + y 4px;
- borde `danger`;
- aria-invalid.

### Success

- confirmacion clara;
- no ocultar inmediatamente el formulario sin feedback.

## Reduced Motion

### Reglas

Si `prefers-reduced-motion: reduce`:

- desactivar ScrollTrigger;
- no hacer parallax;
- no animar video scale;
- mostrar contenido directamente;
- mantener transiciones maximo 100ms para estados interactivos;
- conservar feedback de focus/error.

### Implementacion prevista

```txt
composables/useReducedMotion.ts
composables/useRevealMotion.ts
imports locales de GSAP en componentes especificos
```

## Performance

### Reglas tecnicas

- Mantener GSAP instalado como herramienta premium de motion, pero no cargarlo globalmente.
- Importar GSAP/ScrollTrigger solo en componentes donde aporte valor real.
- Registrar ScrollTrigger de forma local y client-side cuando una seccion lo necesite.
- No importar GSAP en SSR.
- Usar `onMounted`.
- Limpiar timelines y ScrollTriggers en `onBeforeUnmount`.
- Evitar triggers por cada item si una seccion puede animar una lista completa.
- No usar animaciones infinitas salvo indicadores muy puntuales.
- No usar `will-change` global; aplicarlo solo a elementos animados.

### Presupuesto

```txt
Hero: 1 timeline principal
Seccion: 1 trigger principal
Cards: stagger dentro del trigger de seccion
Microinteracciones: CSS/Motion for Vue
```

## Arquitectura de Motion

### Uso recomendado de GSAP

```txt
components/sections/HomeHero.vue
components/sections/ServiceShowcase.vue
components/sections/ProjectGallery.vue
```

Responsabilidad:

- importar GSAP solo en el componente que lo necesita;
- registrar ScrollTrigger solo client-side;
- construir timelines especificos, medibles y faciles de limpiar;
- evitar que GSAP aumente el JavaScript inicial de toda la aplicacion.

No se recomienda un plugin global para GSAP/ScrollTrigger en esta etapa. La pagina se siente mas premium cuando el motion esta disenado con precision en puntos estrategicos, no cuando toda la aplicacion paga el costo de una libreria aunque no la use.

### Composables

```txt
composables/useReducedMotion.ts
composables/useRevealMotion.ts
composables/useHeroMotion.ts
```

### Componentes

Los componentes no deben contener timelines largos salvo el hero.

Patron:

```txt
Section component
  -> refs
  -> useRevealMotion()
```

## Especificacion por Componente

### HeroIndustrial

- Timeline propio.
- Video scale sutil.
- Texto/CTAs/stats con stagger.
- Reduced motion: contenido visible sin timeline.

### ServicesGrid

- SectionHeader reveal.
- Cards stagger.
- Hover con Motion for Vue o CSS.

### FeaturedProjects

- Header reveal.
- Cards con imagen scale hover.
- Filtros simples sin layout animation compleja.

### SafetyQuality

- Reveal de texto.
- Checklist stagger.
- Sin animaciones dramaticas.

### ClientStrip

- Fade simple.
- No carrusel infinito en demo inicial.

### FinalCta

- Entrada sobria.
- CTA con hover claro.
- Fondo sin parallax pesado.

## Decision para la Demo

Implementar motion progresivamente:

1. Header sticky transition.
2. Hero timeline.
3. Reveals por seccion.
4. Stagger en cards.
5. Hover en cards/botones.
6. Menu mobile.
7. Reduced motion.

No implementar todavia:

- scrollytelling complejo;
- parallax pesado;
- transiciones entre paginas;
- carruseles infinitos;
- animaciones dependientes de imagenes grandes.

## Resultado Esperado

El motion debe hacer que la web se sienta premium, precisa y viva, sin sacrificar lectura, performance ni accesibilidad.
