<template>
  <section class="relative overflow-hidden bg-ink-950 py-20 text-white md:py-28">
    <img
      src="/media/backgrounds/04.jpg"
      alt=""
      class="absolute inset-0 h-full w-full object-cover opacity-20"
      loading="lazy"
    />
    <div class="absolute inset-0 bg-ink-950/78" />

    <div class="relative mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1fr] lg:px-8">
      <SectionHeader
        eyebrow="Seguridad y calidad"
        title="Ejecucion pensada para ambientes donde la continuidad operativa importa."
        description="La experiencia premium no solo muestra imagenes: tambien ordena los criterios tecnicos que reducen riesgo y dan confianza."
        theme="dark"
      />

      <div class="grid gap-3">
        <div
          v-for="item in checks"
          :key="item"
          class="flex gap-4 rounded-md border border-white/12 bg-white/5 p-4"
        >
          <span class="mt-1 h-2.5 w-2.5 shrink-0 rounded-sm bg-signal-500" />
          <p class="text-sm leading-6 text-white/76">{{ item }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const checks = [
  'Planificacion de tareas considerando permisos, interferencias y condiciones de planta.',
  'Coordinacion de equipos tecnicos para minimizar impactos sobre la operacion.',
  'Documentacion y trazabilidad para facilitar seguimiento, cierre y mantenimiento.',
  'Criterios de seguridad integrados al relato comercial y a la ejecucion del servicio.',
]
</script>
