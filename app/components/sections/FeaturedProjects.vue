<script setup lang="ts">
import type { Project } from '~/types/content'

defineProps<{
  projects: Project[]
}>()
</script>

<template>
  <section class="bg-ink-950 py-20 md:py-28">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <SectionHeader
        eyebrow="Casos de obra"
        title="Mini casos que muestran problema, solucion y resultado en campo."
        description="Cada caso resume el contexto tecnico, el servicio aplicado y la evidencia operativa que ayuda a generar confianza."
        theme="dark"
      />

      <div v-reveal="{ variant: 'up' }" class="mt-12 grid gap-5 lg:grid-cols-3">
        <ProjectCard
          v-for="project in projects"
          :key="project.slug"
          :project="project"
          :reveal="false"
        />
      </div>
    </div>
  </section>
</template>
