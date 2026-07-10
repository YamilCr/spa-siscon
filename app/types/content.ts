import type { MediaAsset } from './media'

export interface Cta {
  label: string
  href: string
  variant?: 'primary' | 'secondary' | 'ghost' | 'dark'
}

export interface NavigationItem {
  label: string
  href: string
  isPrimary?: boolean
  isUtility?: boolean
}

export interface Seo {
  title: string
  description: string
  ogImage?: MediaAsset
  canonical?: string
  noIndex?: boolean
  type?: 'website' | 'article'
}

export interface SiteSettings {
  siteName: string
  tagline: string
  logo: MediaAsset
  logoDark: MediaAsset
  contactEmail: string
  careersEmail: string
  phone: string
  whatsapp: string
  address: string
  socialLinks: {
    whatsapp: string
    email: string
    linkedin: string
    instagram: string
  }
  navigation: NavigationItem[]
  defaultSeo: Seo
}

export interface StatItem {
  value: string
  label: string
}

export interface HeroContent {
  eyebrow: string
  title: string
  subtitle: string
  primaryCta: Cta
  secondaryCta?: Cta
  media: MediaAsset
  stats: StatItem[]
}

export interface Service {
  title: string
  slug: string
  summary: string
  category: string
  capabilities: string[]
  benefits: string[]
  media: MediaAsset
  featured?: boolean
  order: number
}

export interface Project {
  title: string
  slug: string
  summary: string
  problem: string
  solution: string
  sector: string
  services: string[]
  appliedService: string
  location: string
  year: string
  scope: string
  result: string
  media: MediaAsset
  featured?: boolean
}

export interface Sector {
  title: string
  slug: string
  summary: string
}
