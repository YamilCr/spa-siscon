import type { Project, Seo, Service } from '~/types/content'

export const applyPageSeo = (seo: Seo) => {
  const config = useRuntimeConfig()
  const siteUrl = String(config.public.siteUrl || '').replace(/\/$/, '')
  const route = useRoute()
  const rawCanonical = seo.canonical || route.path
  const canonical = rawCanonical.startsWith('http')
    ? rawCanonical
    : `${siteUrl}${rawCanonical.startsWith('/') ? rawCanonical : `/${rawCanonical}`}`
  const title = seo.title
  const description = seo.description
  const image = seo.ogImage?.src
    ? seo.ogImage.src.startsWith('http')
      ? seo.ogImage.src
      : `${siteUrl}${seo.ogImage.src}`
    : `${siteUrl}/media/hero/poster.jpg`

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogImage: image,
    ogSiteName: 'Siscon Industry',
    ogLocale: 'es_AR',
    ogType: seo.type || 'website',
    ogUrl: canonical,
    robots: seo.noIndex ? 'noindex,nofollow' : 'index,follow',
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
  })

  useHead({
    link: [{ rel: 'canonical', href: canonical }],
  })
}

export const applyOrganizationSchema = () => {
  const config = useRuntimeConfig()
  const siteUrl = String(config.public.siteUrl || '').replace(/\/$/, '')

  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Organization',
          '@id': `${siteUrl}/#organization`,
          name: 'Siscon Industry',
          url: siteUrl,
          logo: `${siteUrl}/media/logos/logo-dark.png`,
          email: 'contacto@sisconindustry.com.ar',
          telephone: '+54 9 280 000 0000',
          sameAs: [],
          contactPoint: [
            {
              '@type': 'ContactPoint',
              contactType: 'sales',
              email: 'contacto@sisconindustry.com.ar',
              telephone: '+54 9 280 000 0000',
              areaServed: 'AR',
              availableLanguage: ['es'],
            },
          ],
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Comodoro Rivadavia',
            addressRegion: 'Chubut',
            addressCountry: 'AR',
          },
          makesOffer: [
            'Obras civiles e industriales',
            'Piping industrial',
            'Montaje electromecanico',
            'Instrumentacion',
            'Automatizacion y tableros',
            'Mantenimiento industrial',
          ],
        }),
      },
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          '@id': `${siteUrl}/#localbusiness`,
          name: 'Siscon Industry',
          image: `${siteUrl}/media/hero/poster.jpg`,
          url: siteUrl,
          telephone: '+54 9 280 000 0000',
          email: 'contacto@sisconindustry.com.ar',
          priceRange: '$$',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Comodoro Rivadavia',
            addressRegion: 'Chubut',
            addressCountry: 'AR',
          },
          areaServed: [
            'Chubut',
            'Santa Cruz',
            'Neuquen',
            'Rio Negro',
            'Salta',
            'Argentina',
          ],
        }),
      },
    ],
  })
}

export const applyServiceSchema = () => {
  const config = useRuntimeConfig()
  const siteUrl = String(config.public.siteUrl || '').replace(/\/$/, '')

  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Obras y servicios industriales',
          provider: {
            '@type': 'Organization',
            name: 'Siscon Industry',
          },
          areaServed: 'Argentina',
          serviceType: [
            'Obras civiles e industriales',
            'Piping industrial',
            'Montaje electromecanico',
            'Instrumentacion',
            'Automatizacion y tableros',
            'Mantenimiento industrial',
          ],
          url: `${siteUrl}/obras-y-servicios`,
        }),
      },
    ],
  })
}

export const applySingleServiceSchema = (service: Service) => {
  const config = useRuntimeConfig()
  const siteUrl = String(config.public.siteUrl || '').replace(/\/$/, '')

  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.summary,
          provider: {
            '@type': 'Organization',
            name: 'Siscon Industry',
          },
          areaServed: 'Argentina',
          serviceType: service.category,
          url: `${siteUrl}/obras-y-servicios/${service.slug}`,
        }),
      },
    ],
  })
}

export const applyProjectCaseListSchema = (projects: Project[]) => {
  const config = useRuntimeConfig()
  const siteUrl = String(config.public.siteUrl || '').replace(/\/$/, '')

  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Casos de obra Siscon Industry',
          itemListElement: projects.map((project, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'CreativeWork',
              name: project.title,
              description: project.summary,
              about: project.problem,
              locationCreated: project.location,
              dateCreated: project.year,
              url: `${siteUrl}/proyectos#${project.slug}`,
            },
          })),
        }),
      },
    ],
  })
}
