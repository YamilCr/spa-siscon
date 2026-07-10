<template>
  <section class="bg-white py-20 md:py-28">
    <div class="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
      <SectionHeader
        eyebrow="Enfoque"
        title="Una plataforma comercial para mostrar capacidad real en campo."
        description="La demo prioriza claridad tecnica, evidencia visual y un flujo comercial directo para decisores industriales."
      />

      <div class="grid gap-4 sm:grid-cols-3">
        <div
          v-reveal="{ delay: 80, variant: 'scale' }"
          class="rounded-md border border-steel-500/20 p-6 transition duration-300 hover:-translate-y-2 hover:border-signal-500/50 hover:shadow-xl hover:shadow-steel-800/12"
        >
          <p class="font-mono text-sm font-semibold text-signal-600">01</p>
          <h3 class="mt-4 font-display text-lg font-semibold">Ingenieria</h3>
          <p class="mt-3 text-sm leading-6 text-steel-700">
            Analisis, planificacion y criterios tecnicos para cada intervencion.
          </p>
        </div>
        <div
          v-reveal="{ delay: 160, variant: 'scale' }"
          class="rounded-md border border-steel-500/20 p-6 transition duration-300 hover:-translate-y-2 hover:border-signal-500/50 hover:shadow-xl hover:shadow-steel-800/12"
        >
          <p class="font-mono text-sm font-semibold text-signal-600">02</p>
          <h3 class="mt-4 font-display text-lg font-semibold">Ejecucion</h3>
          <p class="mt-3 text-sm leading-6 text-steel-700">
            Equipos preparados para operar en plantas, obras y entornos exigentes.
          </p>
        </div>
        <div
          v-reveal="{ delay: 240, variant: 'scale' }"
          class="rounded-md border border-steel-500/20 p-6 transition duration-300 hover:-translate-y-2 hover:border-signal-500/50 hover:shadow-xl hover:shadow-steel-800/12"
        >
          <p class="font-mono text-sm font-semibold text-signal-600">03</p>
          <h3 class="mt-4 font-display text-lg font-semibold">Continuidad</h3>
          <p class="mt-3 text-sm leading-6 text-steel-700">
            Servicios orientados a disponibilidad, seguridad y trazabilidad.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
