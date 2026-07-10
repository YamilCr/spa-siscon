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
<section class="relative overflow-hidden bg-white px-5 pb-20 pt-36 lg:px-8">
  <!-- Mitad oscura con corte diagonal, alineada al lado del SectionHeader -->
  <div
    class="pointer-events-none absolute inset-0 hidden opacity-90 bg-zinc-900 lg:block"
    style="clip-path: polygon(0 0, 79% 0, 40% 100%, 0 100%);"
  ></div>

  <div class="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.85fr_1.15fr]">
    <SectionHeader
      eyebrow="Contacto comercial"
      as="h1"
      title="Solicita una cotizacion tecnica para tu obra o servicio industrial."
      description="Indicanos tipo de servicio, ubicacion, urgencia, empresa y alcance preliminar. Con esa informacion podemos orientar mejor la respuesta comercial y tecnica."
      theme="dark"
    />

    <ContactFormSection />
  </div>
</section>
</template>
