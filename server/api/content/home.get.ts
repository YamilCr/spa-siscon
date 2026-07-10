import { getMockHomeContent } from '~/utils/cmsMocks'
import { createSanityClient } from '~/utils/sanity'
import { homeContentQuery } from '~/utils/sanityQueries'

export default defineEventHandler(async () => {
  const fallback = getMockHomeContent()
  const client = createSanityClient()

  if (!client) {
    return {
      status: {
        provider: 'mock',
        enabled: false,
        configured: false,
      },
      data: fallback,
    }
  }

  try {
    const data = await client.fetch(homeContentQuery)

    return {
      status: {
        provider: 'sanity',
        enabled: true,
        configured: true,
      },
      data: {
        ...fallback,
        ...data,
      },
    }
  } catch (error) {
    console.warn('Sanity content fetch failed. Falling back to mock content.', error)

    return {
      status: {
        provider: 'mock',
        enabled: true,
        configured: true,
      },
      data: fallback,
    }
  }
})
