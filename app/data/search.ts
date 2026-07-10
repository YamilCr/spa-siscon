import { projects } from './projects'
import { sectors } from './sectors'
import { services } from './services'

export type PublicSearchType = 'Servicio' | 'Proyecto' | 'Sector' | 'Pagina'

export interface PublicSearchItem {
  id: string
  type: PublicSearchType
  title: string
  description: string
  href: string
  keywords: string[]
}

const pages: PublicSearchItem[] = [
  {
    id: 'page-home',
    type: 'Pagina',
    title: 'Inicio',
    description: 'Vista general de obras, servicios, proyectos y contacto comercial.',
    href: '/',
    keywords: ['home', 'siscon', 'industria', 'obra', 'servicios'],
  },
  {
    id: 'page-company',
    type: 'Pagina',
    title: 'Empresa',
    description: 'Enfoque tecnico, capacidad operativa, seguridad y metodologia.',
    href: '/empresa',
    keywords: ['empresa', 'ingenieria', 'seguridad', 'calidad', 'metodologia'],
  },
  {
    id: 'page-services',
    type: 'Pagina',
    title: 'Obras y Servicios',
    description: 'Oferta tecnica para plantas, infraestructura y procesos industriales.',
    href: '/obras-y-servicios',
    keywords: ['servicios', 'obra civil', 'piping', 'montaje', 'mantenimiento'],
  },
  {
    id: 'page-projects',
    type: 'Pagina',
    title: 'Proyectos',
    description: 'Casos de obra, resultados y evidencia visual de ejecucion en campo.',
    href: '/proyectos',
    keywords: ['proyectos', 'obras', 'casos', 'galeria', 'campo'],
  },
  {
    id: 'page-contact',
    type: 'Pagina',
    title: 'Contacto',
    description: 'Formulario de cotizacion y consulta tecnica comercial.',
    href: '/contacto',
    keywords: ['contacto', 'cotizacion', 'consulta', 'asesor', 'presupuesto'],
  },
]

export const publicSearchItems: PublicSearchItem[] = [
  ...pages,
  ...services.map((service) => ({
    id: `service-${service.slug}`,
    type: 'Servicio' as const,
    title: service.title,
    description: service.summary,
    href: `/obras-y-servicios/${service.slug}`,
    keywords: [
      service.category,
      ...service.capabilities,
      ...service.benefits,
    ],
  })),
  ...projects.map((project) => ({
    id: `project-${project.slug}`,
    type: 'Proyecto' as const,
    title: project.title,
    description: project.summary,
    href: '/proyectos',
    keywords: [
      project.sector,
      project.location,
      project.year,
      project.scope,
      project.result,
      project.appliedService,
      ...project.services,
    ],
  })),
  ...sectors.map((sector) => ({
    id: `sector-${sector.slug}`,
    type: 'Sector' as const,
    title: sector.title,
    description: sector.summary,
    href: '/#sectores',
    keywords: [sector.slug, 'sector', 'industria', 'servicios'],
  })),
]
