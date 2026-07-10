<script setup lang="ts">
import { services } from '~/data/services'

applyPageSeo({
  title: 'Obras y Servicios',
  description: 'Servicios industriales: obra civil, piping, montaje, instrumentacion y mantenimiento.',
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
      title="Oferta tecnica para plantas, infraestructura y procesos industriales."
      description="Servicios integrales para obra civil, piping, montaje electromecanico, instrumentacion, automatizacion, mantenimiento e infraestructura energetica."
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
