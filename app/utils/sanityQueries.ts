import groq from 'groq'

export const homeContentQuery = groq`{
  "site": *[_type == "siteSettings"][0]{
    siteName,
    tagline,
    contactEmail,
    phone,
    whatsapp,
    address,
    "navigation": mainNavigation[]{
      label,
      href,
      isPrimary
    },
    defaultSeo{
      title,
      description,
      canonical,
      noIndex
    }
  },
  "services": *[_type == "service"] | order(order asc){
    title,
    "slug": slug.current,
    summary,
    category,
    capabilities,
    benefits,
    featured,
    order
  },
  "projects": *[_type == "project"] | order(year desc)[0...6]{
    title,
    "slug": slug.current,
    summary,
    sector,
    services,
    location,
    year,
    scope,
    result,
    featured
  },
  "sectors": *[_type == "sector"] | order(order asc){
    title,
    "slug": slug.current,
    summary
  }
}`
