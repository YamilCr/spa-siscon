<script setup lang="ts">
import type { Project } from '~/types/content'

withDefaults(
  defineProps<{
    projects: Project[]
    compact?: boolean
  }>(),
  {
    compact: false,
  },
)
</script>

<template>
  <section :class="['bg-ink-950', compact ? 'py-16 md:py-20' : 'py-20 md:py-28']">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <SectionHeader
        eyebrow="Casos de obra"
        :title="compact
          ? 'Obras que muestran capacidad real en campo.'
          : 'Mini casos que muestran problema, solucion y resultado en campo.'"
        :description="compact
          ? 'Problema, respuesta tecnica y resultado en proyectos industriales.'
          : 'Cada caso resume el contexto tecnico, el servicio aplicado y la evidencia operativa que ayuda a generar confianza.'"
        theme="dark"
      />

      <div v-reveal="{ variant: 'up' }" class="mt-12 grid gap-5 lg:grid-cols-3">
        <ProjectCard
          v-for="project in projects"
          :key="project.slug"
          :project="project"
          :reveal="false"
          :compact="compact"
        />
      </div>

      <div v-if="compact" class="mt-10 text-white">
        <AppButton href="/proyectos" variant="secondary">Ver todos los proyectos</AppButton>
      </div>
    </div>
  </section>
</template>
