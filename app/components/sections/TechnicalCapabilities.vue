<template>
  <section class="bg-ink-950 py-20 text-white md:py-28">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <div class="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeader
          eyebrow="Capacidades tecnicas"
          title="Capacidades transversales para planificar, ejecutar y cerrar trabajos industriales."
          description="La operacion combina relevamiento, planificacion, montaje, documentacion y soporte para sostener trazabilidad en cada servicio."
          theme="dark"
        />

        <div class="grid gap-3 sm:grid-cols-2">
          <div
            v-for="capability in capabilities"
            :key="capability"
            class="rounded-md border border-white/12 bg-white/5 p-5 text-sm font-semibold text-white/78"
          >
            {{ capability }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const capabilities = [
  'Relevamiento tecnico en planta',
  'Planificacion de tareas e interferencias',
  'Montaje y adecuaciones en campo',
  'Canalizaciones, conexionado e instrumentacion',
  'Soporte para tableros y automatizacion',
  'Mantenimiento preventivo y correctivo',
  'Paradas programadas',
  'Documentacion y trazabilidad de cierre',
]
</script>
