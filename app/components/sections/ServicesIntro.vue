<template>
  <section class="bg-white py-20 md:py-28">
    <div class="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
      <SectionHeader
        eyebrow="Alcance"
        title="Servicios pensados para intervenir sin perder de vista la continuidad operativa."
        description="La pagina organiza la oferta tecnica para que un responsable de planta, mantenimiento u obra pueda identificar rapidamente capacidades, beneficios y tipo de respuesta."
      />

      <div class="grid gap-4 sm:grid-cols-2">
        <div
          v-for="item in highlights"
          :key="item.title"
          class="rounded-md border border-steel-500/20 bg-zinc-100 p-6"
        >
          <p class="font-mono text-xs font-semibold uppercase text-signal-600">{{ item.code }}</p>
          <h3 class="mt-4 font-display text-lg font-semibold text-ink-950">{{ item.title }}</h3>
          <p class="mt-3 text-sm leading-6 text-steel-700">{{ item.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const highlights = [
  {
    code: '01',
    title: 'Intervencion tecnica',
    description: 'Lectura del contexto operativo, alcance, restricciones y requerimientos de seguridad.',
  },
  {
    code: '02',
    title: 'Equipo de campo',
    description: 'Servicios ejecutados por perfiles orientados a obra, montaje, mantenimiento y control.',
  },
  {
    code: '03',
    title: 'Gestion integral',
    description: 'Coordinacion de materiales, tareas, documentacion, avances y cierre tecnico.',
  },
  {
    code: '04',
    title: 'Escalabilidad',
    description: 'Base preparada para presentar servicios editables desde CMS y medios optimizados.',
  },
]
</script>
