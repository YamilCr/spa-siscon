import { projects } from '~/data/projects'
import { sectors } from '~/data/sectors'
import { services } from '~/data/services'
import { siteSettings } from '~/data/site'
import type { HomeContent } from '~/types/cms'

export const getMockHomeContent = (): HomeContent => ({
  site: siteSettings,
  services,
  projects,
  sectors,
})
