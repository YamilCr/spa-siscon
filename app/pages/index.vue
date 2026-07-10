<script setup lang="ts">
import { mediaAssets } from '~/data/media'
applyPageSeo({
  title: 'Ingenieria y obras para la industria',
  description:
    'Obras, servicios y provision de equipos en electricidad, mecanica, civil, instrumentacion, automatizacion y telemetria para Oil & Gas, mineria y energia.',
  ogImage: {
    id: 'og-home',
    provider: 'local',
    type: 'image',
    src: '/media/hero/poster.jpg',
    alt: 'Obras y servicios industriales Siscon',
  },
})
applyOrganizationSchema()

const { data: homeContent } = await useHomeContent()

const services = computed(() => homeContent.value?.data.services || [])
const projects = computed(() => homeContent.value?.data.projects || [])
const sectors = computed(() => homeContent.value?.data.sectors || [])

const hero = {
  eyebrow: 'Siscon Industry / Obras y servicios',
  title: 'Ingenieria, obras y servicios para la industria.',
  subtitle:
    'Ejecutamos obras, servicios y provision de equipos en electricidad, mecanica, civil, instrumentacion, automatizacion y telemetria para Oil & Gas, mineria y energia.',
  primaryCta: {
    label: 'Solicitar cotizacion',
    href: '/contacto',
    variant: 'primary' as const,
  },
  secondaryCta: {
    label: 'Ver obras y servicios',
    href: '/obras-y-servicios',
    variant: 'secondary' as const,
  },
  media: mediaAssets.heroVideo2,
  stats: [
    { value: '2001', label: 'Trayectoria industrial' },
    { value: '+7', label: 'Lineas de servicio' },
    { value: 'O&G', label: 'Mineria y energia' },
  ],
}
</script>

<template>
  <div>
    <HeroIndustrial :hero="hero" />
    <ValuePillars />
    <ServicesGrid :services="services" />
    <CapabilitiesBand />
    <FeaturedProjects :projects="projects" />
    <ProcessSteps />
    <SafetyQuality />
    <SectorList :sectors="sectors" />
    <ClientStrip />
    <FinalCta />
  </div>
</template>
