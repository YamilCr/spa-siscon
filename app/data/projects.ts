import type { Project } from '~/types/content'
import { mediaAssets } from './media'

export const projects: Project[] = [
  {
    title: 'Piping y tracing electrico',
    slug: 'piping-tracing-electrico',
    summary: 'Intervencion tecnica sobre sistema de piping con soporte electrico asociado.',
    problem:
      'El cliente necesitaba intervenir un sistema de piping con trazabilidad tecnica y minimo impacto sobre la continuidad operativa.',
    solution:
      'Se coordino montaje, soporte electrico asociado y control de instalacion con criterios de seguridad y documentacion de avance.',
    sector: 'Oil & gas',
    services: ['Piping', 'Electricidad'],
    appliedService: 'Piping industrial',
    location: 'Patagonia',
    year: '2025',
    scope: 'Montaje e integracion',
    result: 'Sistema operativo con mejor trazabilidad de instalacion.',
    media: mediaAssets.projectPiping,
    featured: true,
  },
  {
    title: 'Instalacion de bombas de despacho',
    slug: 'instalacion-bombas-despacho',
    summary: 'Montaje electromecanico para sistema de despacho en entorno industrial.',
    problem:
      'La operacion requeria incorporar equipos de despacho con una instalacion confiable y preparada para uso continuo.',
    solution:
      'Se ejecuto montaje electromecanico, alineacion operativa y soporte de puesta en servicio para reducir riesgos de arranque.',
    sector: 'Energia',
    services: ['Montaje electromecanico', 'Mantenimiento'],
    appliedService: 'Montaje electromecanico',
    location: 'Chubut',
    year: '2025',
    scope: 'Instalacion y soporte',
    result: 'Equipos instalados para continuidad operativa.',
    media: mediaAssets.projectPumps,
    featured: true,
  },
  {
    title: 'Obra civil industrial',
    slug: 'obra-civil-industrial',
    summary: 'Ejecucion de infraestructura civil para operacion industrial en campo.',
    problem:
      'La planta necesitaba adecuar infraestructura civil para integrar nuevos requerimientos operativos en campo.',
    solution:
      'Se planifico y ejecuto la obra con coordinacion de recursos, control de avance y preparacion para integracion tecnica posterior.',
    sector: 'Infraestructura',
    services: ['Obra civil', 'Servicios industriales'],
    appliedService: 'Obras civiles e industriales',
    location: 'Argentina',
    year: '2024',
    scope: 'Obra y adecuacion',
    result: 'Infraestructura lista para integracion operativa.',
    media: mediaAssets.projectCivil,
    featured: true,
  },
]
