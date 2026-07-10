import type { CmsStatus, HomeContent } from '~/types/cms'
import { getMockHomeContent } from '~/utils/cmsMocks'

interface HomeContentResponse {
  status: CmsStatus
  data: HomeContent
}

export const useHomeContent = async () => {
  const fallback = getMockHomeContent()

  return useAsyncData<HomeContentResponse>(
    'home-content',
    () => $fetch('/api/content/home'),
    {
      default: () => ({
        status: {
          provider: 'mock',
          enabled: false,
          configured: false,
        },
        data: fallback,
      }),
    },
  )
}
