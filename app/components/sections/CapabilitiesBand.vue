<template>
  <section class="bg-white py-20 md:py-28">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <div class="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeader
          eyebrow="Capacidades"
          title="Cobertura tecnica para proyectos industriales integrales."
          description="La home resume las disciplinas que despues pueden administrarse desde CMS: servicios, capacidades, sectores y proyectos relacionados."
        />

        <div class="grid gap-3 sm:grid-cols-2">
          <div
            v-for="(item, index) in capabilities"
            :key="item.title"
            v-reveal="{ delay: index * 70, variant: 'scale' }"
            class="technical-indicator rounded-md border border-steel-500/20 bg-zinc-100 p-5 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-signal-500/45 hover:shadow-lg hover:shadow-steel-800/10"
          >
            <p class="font-mono text-xs font-semibold uppercase text-signal-600">
              {{ item.code }}
            </p>
            <h3 class="mt-3 font-display text-lg font-semibold text-ink-950">
              {{ item.title }}
            </h3>
            <p class="mt-2 text-sm leading-6 text-steel-700">
              {{ item.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const capabilities = [
  {
    code: 'CIV',
    title: 'Obra civil industrial',
    description: 'Bases, infraestructura, adecuaciones y soporte para instalaciones productivas.',
  },
  {
    code: 'PIP',
    title: 'Piping y procesos',
    description: 'Montaje, intervencion y mantenimiento de lineas, soportes y sistemas asociados.',
  },
  {
    code: 'EM',
    title: 'Montaje electromecanico',
    description: 'Instalacion de equipos, bombas, estructuras y componentes industriales.',
  },
  {
    code: 'I&C',
    title: 'Instrumentacion y control',
    description: 'Conexionado, canalizaciones y soporte para medicion y automatizacion.',
  },
  {
    code: 'SEG',
    title: 'Seguridad operativa',
    description: 'Planificacion y ejecucion con foco en continuidad, permisos y trabajo seguro.',
  },
  {
    code: 'MNT',
    title: 'Mantenimiento',
    description: 'Correctivo, preventivo y paradas programadas para sostener disponibilidad.',
  },
]
</script>
