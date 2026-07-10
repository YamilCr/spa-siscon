import { createClient, type SanityClient } from '@sanity/client'

export const createSanityClient = (): SanityClient | null => {
  const config = useRuntimeConfig()

  const projectId = String(config.public.sanityProjectId || '')
  const dataset = String(config.public.sanityDataset || '')
  const apiVersion = String(config.public.sanityApiVersion || '2026-07-09')
  const useCdn = Boolean(config.public.sanityUseCdn)
  const enabled = Boolean(config.public.sanityEnabled)

  if (!enabled || !projectId || !dataset) {
    return null
  }

  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn,
  })
}
