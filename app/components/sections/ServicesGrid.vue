<script setup lang="ts">
import type { Service } from '~/types/content'

withDefaults(
  defineProps<{
    services: Service[]
    compact?: boolean
  }>(),
  {
    compact: false,
  },
)
</script>

<template>
  <section :class="['bg-zinc-100', compact ? 'py-16 md:py-20' : 'py-20 md:py-28']">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <SectionHeader
        eyebrow="Obras y servicios"
        title="Capacidades integrales para instalaciones industriales."
        :description="compact
          ? 'Soluciones tecnicas para obras, instalaciones y operaciones industriales.'
          : 'Siete lineas de servicio para resolver necesidades tecnicas de planta, infraestructura, montaje, medicion y control.'"
      />

      <div :class="['grid gap-5 md:grid-cols-2 lg:grid-cols-3', compact ? 'mt-10 xl:grid-cols-4' : 'mt-12']">
        <ServiceCard
          v-for="service in services"
          :key="service.slug"
          :service="service"
          :compact="compact"
        />
      </div>

      <div v-if="compact" class="mt-10">
        <AppButton href="/obras-y-servicios" variant="dark">Ver todos los servicios</AppButton>
      </div>
    </div>
  </section>
</template>
