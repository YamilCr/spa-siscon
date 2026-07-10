<script setup lang="ts">
import type { Service } from '~/types/content'

defineProps<{
  services: Service[]
}>()
</script>

<template>
  <section class="bg-zinc-100 py-20 md:py-28">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <SectionHeader
        eyebrow="Obras y servicios"
        title="Capacidades integrales para instalaciones industriales."
        description="Siete lineas de servicio para resolver necesidades tecnicas de planta, infraestructura, montaje, medicion y control."
      />

      <div class="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <ServiceCard v-for="service in services" :key="service.slug" :service="service" />
      </div>
    </div>
  </section>
</template>
