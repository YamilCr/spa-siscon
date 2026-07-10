import type { Project, Sector, Service, SiteSettings } from './content'

export interface HomeContent {
  site: SiteSettings
  services: Service[]
  projects: Project[]
  sectors: Sector[]
}

export interface CmsStatus {
  provider: 'mock' | 'sanity'
  enabled: boolean
  configured: boolean
}
