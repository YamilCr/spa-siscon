<template>
  <section class="bg-zinc-100 py-16 md:py-20">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <SectionHeader
        eyebrow="Metodo"
        title="De la necesidad tecnica a la ejecucion en campo."
        description="Un metodo de trabajo claro, coordinado y trazable."
      />

      <div class="mt-12 grid gap-4 lg:grid-cols-4">
        <article
          v-for="(step, index) in steps"
          :key="step.title"
          class="card-lift-zone group h-full"
        >
          <div
            v-reveal="{ delay: index * 90, variant: 'up' }"
            class="card-lift-surface technical-indicator h-full rounded-md border border-steel-500/20 bg-white p-6 transition-[border-color,box-shadow,transform] duration-300 group-hover:border-signal-500/50 group-hover:shadow-xl group-hover:shadow-steel-800/12"
          >
            <p class="font-mono text-sm font-semibold text-signal-600">{{ step.number }}</p>
            <h3 class="mt-5 font-display text-xl font-semibold text-ink-950">{{ step.title }}</h3>
            <p class="mt-3 text-sm leading-6 text-steel-700">{{ step.description }}</p>
          </div>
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
    description: 'Relevamos alcance, interferencias y condiciones de obra.',
  },
  {
    number: '02',
    title: 'Plan tecnico',
    description: 'Definimos recursos, metodologia, seguridad y tiempos.',
  },
  {
    number: '03',
    title: 'Ejecucion',
    description: 'Coordinamos equipos, avance y documentacion en campo.',
  },
  {
    number: '04',
    title: 'Cierre y soporte',
    description: 'Validamos la entrega y aseguramos trazabilidad y soporte.',
  },
]
</script>
