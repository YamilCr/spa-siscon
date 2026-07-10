import type { SiteSettings } from '~/types/content'
import { mediaAssets } from './media'

export const siteSettings: SiteSettings = {
  siteName: 'Siscon Industry',
  tagline: 'Ingenieria, obras, servicios y provision de equipos industriales',
  logo: mediaAssets.logo,
  logoDark: mediaAssets.logoDark,
  contactEmail: 'info@sisconindustry.com',
  careersEmail: 'rrhh@sisconindustry.com',
  phone: '+54 9 297 596 1245',
  whatsapp: 'https://wa.me/5492975961245',
  address: 'Comodoro Rivadavia, Chubut - Cipolletti, Rio Negro',
  socialLinks: {
    whatsapp: 'https://wa.me/5492975961245',
    email: 'mailto:info@sisconindustry.com',
    linkedin: '#',
    instagram: '#',
  },
  navigation: [
    { label: 'Inicio', href: '/' },
    { label: 'Empresa', href: '/empresa' },
    { label: 'Obras y Servicios', href: '/obras-y-servicios' },
    { label: 'Proyectos', href: '/proyectos' },
    { label: 'Contacto', href: '/contacto' },
    { label: 'Intranet', href: '/intranet', isUtility: true },
    { label: 'Solicitar cotizacion', href: '/contacto', isPrimary: true },
  ],
  defaultSeo: {
    title: 'Ingenieria y obras para la industria',
    description:
      'Empresa argentina desde 2001. Obras, servicios y provision de equipos en electricidad, mecanica, civil, instrumentacion, automatizacion y telemetria para Oil & Gas, mineria y energia.',
  },
}
