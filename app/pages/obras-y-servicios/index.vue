<script setup lang="ts">
import { services } from '~/data/services'

applyPageSeo({
  title: 'Obras y Servicios',
  description:
    'Obras, servicios y provision de equipos en electricidad, mecanica, civil, instrumentacion, automatizacion, telemetria y georradar para industria.',
  ogImage: {
    id: 'og-services',
    provider: 'local',
    type: 'image',
    src: '/media/backgrounds/03-2.jpg',
    alt: 'Servicios industriales Siscon',
  },
})
applyServiceSchema()
</script>

<template>
  <div>
    <PageVideoHero
      eyebrow="Obras y Servicios"
      title="Servicios integrales para intervenir plantas, obras e infraestructura industrial."
      description="Electricidad, soldadura, obras civiles, instrumentacion, control, telesupervision, provision de equipos y georradar para Oil & Gas, mineria y energia."
      :primary-cta="{ label: 'Solicitar cotizacion', href: '/contacto', variant: 'primary' }"
      :secondary-cta="{ label: 'Ver detalle tecnico', href: '#detalle-servicios', variant: 'secondary' }"
    />
    <ServicesIntro />
    <ServicesGrid :services="services" />
    <div id="detalle-servicios">
      <ServiceDetailList :services="services" />
    </div>
    <TechnicalCapabilities />
    <SafetyQuality />
    <ServiceQuoteCta />
  </div>
</template>
