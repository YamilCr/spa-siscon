<script setup lang="ts">
applyPageSeo({
  title: 'Solicitar cotizacion',
  description: 'Solicita una cotizacion tecnica para obras y servicios industriales.',
  ogImage: {
    id: 'og-contact',
    provider: 'local',
    type: 'image',
    src: '/media/backgrounds/02.jpg',
    alt: 'Contacto tecnico Siscon',
  },
})
</script>

<template>
  <section class="bg-zinc-100 px-5 pb-20 pt-36 lg:px-8">
    <div class="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.85fr_1.15fr]">
      <SectionHeader
        eyebrow="Contacto comercial"
        as="h1"
        title="Solicita una cotizacion tecnica para tu obra o servicio industrial."
        description="Indicanos tipo de servicio, ubicacion, urgencia, empresa y alcance preliminar. Con esa informacion podemos orientar mejor la respuesta comercial y tecnica."
      />

      <ContactFormSection />
    </div>
  </section>
</template>
