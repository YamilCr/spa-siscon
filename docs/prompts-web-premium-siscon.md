# Prompts para Web Premium Siscon

Este documento ordena los prompts que vamos a ejecutar para crear una pagina web de prueba inspirada en Siscon Industry, usando:

- Nuxt 4 + Vue 3 + TypeScript
- Tailwind CSS
- GSAP + Motion for Vue
- Cloudinary para imagenes y videos
- Sanity o Strapi para contenido editable
- Vercel, Netlify o Cloudflare Pages para deploy

La demo debe verse como una evolucion premium de una empresa de obras y servicios industriales, no como una copia literal del sitio actual.

## 01. Discovery y Direccion del Producto

```txt
Analiza el objetivo de una web premium para una empresa industrial tipo Siscon Industry.

Define:
- publico objetivo;
- propuesta de valor;
- tono visual;
- secciones principales;
- mensajes comerciales;
- diferenciales tecnicos;
- criterios de calidad premium.

Contexto:
- La empresa ofrece obras y servicios industriales.
- Queremos modernizar la experiencia actual.
- La web debe transmitir ingenieria, seguridad, capacidad operativa, trayectoria y confianza.
- Debe estar preparada para CMS, analytics, CRM, videos optimizados y performance.

No escribas codigo todavia. Entrega una definicion estrategica clara.
```

## 02. Arquitectura del Sitio

```txt
Define la arquitectura de informacion para la nueva web premium de Siscon.

Inclui:
- sitemap;
- estructura de navegacion;
- secciones de la home;
- pagina de obras y servicios;
- pagina de empresa;
- pagina de proyectos o galeria;
- pagina de contacto;
- modelos de contenido editables;
- CTAs principales;
- prioridades mobile.

Stack objetivo:
- Nuxt 4;
- Vue 3;
- TypeScript;
- Tailwind CSS;
- GSAP;
- Motion for Vue;
- Cloudinary;
- Sanity o Strapi.

No escribas codigo. Entrega una arquitectura lista para implementar.
```

## 03. Decision CMS: Sanity vs Strapi

```txt
Compara Sanity y Strapi para esta demo web premium industrial.

Evalua:
- velocidad de implementacion;
- panel editable para cliente;
- preview de contenido;
- modelado de paginas y secciones;
- media;
- integracion con Nuxt 4;
- hosting y mantenimiento;
- costo operativo;
- escalabilidad.

Recomenda una opcion para la prueba y explica por que.
Inclui los schemas o content types iniciales que deberiamos crear.
No escribas codigo todavia.
```

## 04. Inventario y Curadoria de Assets

```txt
Revisa los assets locales disponibles en:

- assets/obras-servicios/images/from-siscon
- assets/obras-servicios/videos/from-siscon
- assets/obras-servicios/images/curated-external
- assets/obras-servicios/docs/*.csv

Clasifica los assets por uso:
- hero;
- servicios;
- obras/proyectos;
- clientes;
- fondos;
- thumbnails;
- material solo de referencia.

Indica:
- que imagenes conviene usar;
- que videos conviene usar;
- que assets requieren atribucion;
- que assets deberian reemplazarse antes de produccion;
- que optimizaciones aplicar antes de subir a Cloudinary.

No escribas codigo. Entrega un inventario curado.
```

## 05. Direccion UI/UX

```txt
Define la direccion UI/UX para una web premium industrial de Siscon.

Inclui:
- sistema visual;
- paleta de colores;
- tipografias recomendadas;
- estilo de layout;
- estilo de botones y formularios;
- uso de imagen/video;
- estados hover/focus;
- componentes reutilizables;
- criterios responsive;
- criterios de accesibilidad.

Evita una estetica generica de landing page.
La web debe sentirse industrial, sobria, tecnica, moderna y confiable.
No escribas codigo todavia.
```

## 06. Sistema de Motion Design

```txt
Define el sistema de motion design para la web premium.

Stack:
- GSAP;
- ScrollTrigger;
- Motion for Vue.

Inclui:
- principios de animacion;
- que elementos se animan;
- que elementos no se animan;
- transiciones por seccion;
- animaciones de hero;
- reveals de contenido;
- animaciones de cards;
- interacciones de galeria;
- restricciones para performance;
- soporte para prefers-reduced-motion.

No escribas codigo todavia. Entrega una especificacion de motion lista para implementar.
```

## 07. Scaffold del Proyecto Nuxt

```txt
Crea el proyecto base con Nuxt 4, Vue 3 y TypeScript.

Configura:
- Tailwind CSS;
- estructura de carpetas;
- pages;
- layouts;
- components;
- composables;
- content mocks;
- assets locales iniciales;
- configuracion SEO base;
- ESLint/Prettier si aplica;
- scripts de dev/build/test.

No conectes CMS real todavia.
Usa data mock tipada para avanzar rapido.
```

## 08. Implementacion Home Premium

```txt
Implementa la home premium de prueba.

Debe incluir:
- header responsive;
- hero con video industrial;
- bloque de propuesta de valor;
- servicios destacados;
- metricas de capacidad;
- obras/proyectos destacados;
- proceso de trabajo;
- clientes o sectores;
- CTA comercial;
- footer completo.

Usa:
- Nuxt 4;
- Vue 3;
- TypeScript;
- Tailwind CSS;
- assets locales curados;
- componentes reutilizables.

No conectes Cloudinary todavia si eso bloquea el avance; deja abstraccion preparada.
```

## 09. Pagina Obras y Servicios

```txt
Implementa la pagina "Obras y Servicios".

Debe incluir:
- intro editorial;
- listado de servicios industriales;
- detalle por categoria;
- imagen representativa por servicio;
- capacidades tecnicas;
- seguridad y calidad;
- CTA a contacto o cotizacion.

Servicios base:
- obras civiles e industriales;
- piping;
- montaje electromecanico;
- instrumentacion;
- automatizacion y tableros;
- mantenimiento industrial;
- energia y servicios complementarios.

Usa data mock tipada y componentes reutilizables.
```

## 10. Integracion Cloudinary

```txt
Integra Cloudinary para imagenes y videos.

Objetivos:
- centralizar URLs de assets;
- usar transformaciones responsive;
- generar posters de video;
- servir WebP/AVIF cuando aplique;
- lazy loading;
- placeholders;
- preload solo para hero critico.

Implementa una capa de abstraccion para media:
- helper para imagenes;
- helper para videos;
- tipos TypeScript;
- variables de entorno;
- fallback local para desarrollo.

No rompas la app si faltan credenciales.
```

## 11. Integracion CMS

```txt
Integra el CMS elegido para contenido editable.

Si usamos Sanity:
- configura cliente;
- schemas;
- queries;
- preview draft si aplica;
- tipos TypeScript.

Si usamos Strapi:
- configura API;
- content types;
- permisos publicos controlados;
- cliente HTTP tipado;
- fallback mock.

Contenido editable minimo:
- settings globales;
- navegacion;
- home;
- servicios;
- proyectos;
- clientes;
- SEO por pagina;
- datos de contacto.

La app debe funcionar con fallback mock si el CMS no esta disponible.
```

## 12. Formularios e Integraciones Comerciales

```txt
Implementa formulario de contacto/cotizacion.

Inclui:
- validacion con Zod;
- campos orientados a B2B industrial;
- anti-spam con Turnstile o alternativa;
- envio por endpoint server de Nuxt;
- integracion preparada para CRM;
- evento analytics;
- estados loading/success/error;
- accesibilidad.

Campos sugeridos:
- nombre;
- empresa;
- email;
- telefono;
- tipo de servicio;
- ubicacion;
- mensaje;
- urgencia o plazo estimado.
```

## 13. Performance y SEO

```txt
Optimiza performance y SEO.

Inclui:
- metadata dinamica;
- Open Graph;
- sitemap;
- robots;
- schema.org;
- lazy loading;
- split de componentes pesados;
- optimizacion de fuentes;
- auditoria de bundle;
- Core Web Vitals;
- Lighthouse.

Objetivo:
- Performance >= 90;
- Accessibility >= 90;
- Best Practices >= 90;
- SEO >= 90.
```

## 14. QA Real

```txt
Ejecuta QA real de la demo.

Verifica:
- mobile;
- tablet;
- desktop;
- navegadores principales;
- estados responsive;
- formularios;
- links;
- imagenes y videos;
- animaciones;
- reduced motion;
- performance con red lenta;
- errores de consola.

Usa Playwright si esta disponible.
Entrega reporte de problemas y correcciones aplicadas.
```

## 15. Deploy de Prueba

```txt
Prepara deploy de prueba.

Evalua Vercel, Netlify y Cloudflare Pages para esta app Nuxt.

Configura:
- build command;
- output;
- variables de entorno;
- preview deploy;
- headers/cache;
- redirects si hacen falta;
- notas de operacion.

Entrega recomendacion final para deploy y pasos concretos.
```

## 16. Checklist Final

```txt
Realiza una revision final de la demo web premium.

Verifica:
- coherencia visual;
- responsive;
- accesibilidad;
- performance;
- SEO;
- contenido editable;
- integraciones;
- trazabilidad de assets;
- deuda tecnica;
- siguientes pasos para produccion.

Entrega un resumen ejecutivo y una lista priorizada de mejoras.
```

