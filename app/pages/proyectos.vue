<script setup lang="ts">
import { projects } from '~/data/projects'

applyPageSeo({
  title: 'Proyectos',
  description: 'Casos de obra industriales con problema, solucion, resultado y servicio aplicado.',
  ogImage: {
    id: 'og-projects',
    provider: 'local',
    type: 'image',
    src: '/media/projects/05.jpg',
    alt: 'Proyectos industriales Siscon',
  },
})
applyProjectCaseListSchema(projects)
</script>

<template>
  <div>
    <PageVideoHero
      eyebrow="Proyectos"
      title="Evidencia visual de ejecucion tecnica en campo."
      description="Proyectos mock para validar grilla, filtros y storytelling de obras."
      :primary-cta="{ label: 'Solicitar cotizacion', href: '/contacto', variant: 'primary' }"
      :secondary-cta="{ label: 'Ver obras', href: '#proyectos', variant: 'secondary' }"
    />
    <div id="proyectos" />
    <FeaturedProjects :projects="projects" />
  </div>
</template>
