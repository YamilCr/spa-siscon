<template>
  <section class="bg-zinc-100 py-20 md:py-28">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <SectionHeader
        eyebrow="Metodo"
        title="Un proceso claro para pasar de necesidad tecnica a ejecucion en campo."
        description="La demo presenta un flujo comercial y operativo que ayuda al cliente a entender como se organiza una intervencion industrial."
      />

      <div class="mt-12 grid gap-4 lg:grid-cols-4">
        <article
          v-for="(step, index) in steps"
          :key="step.title"
          v-reveal="{ delay: index * 90, variant: 'up' }"
          class="technical-indicator rounded-md border border-steel-500/20 bg-white p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1.5 hover:border-signal-500/50 hover:shadow-xl hover:shadow-steel-800/12"
        >
          <p class="font-mono text-sm font-semibold text-signal-600">{{ step.number }}</p>
          <h3 class="mt-5 font-display text-xl font-semibold text-ink-950">{{ step.title }}</h3>
          <p class="mt-3 text-sm leading-6 text-steel-700">{{ step.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  {
    number: '01',
    title: 'Relevamiento',
    description: 'Entendimiento de planta, alcance, interferencias, urgencia y condiciones de obra.',
  },
  {
    number: '02',
    title: 'Plan tecnico',
    description: 'Definicion de recursos, metodologia, seguridad, tiempos y criterios de ejecucion.',
  },
  {
    number: '03',
    title: 'Ejecucion',
    description: 'Equipos de campo, coordinacion operativa, control de avance y documentacion.',
  },
  {
    number: '04',
    title: 'Cierre y soporte',
    description: 'Validacion, entrega, trazabilidad y continuidad para mantenimiento o mejoras.',
  },
]
</script>
