<template>
  <section class="bg-white py-16 md:py-20">
    <div class="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
      <SectionHeader
        eyebrow="Enfoque"
        title="Ingenieria y ejecucion para operaciones exigentes."
        description="Planificamos cada intervencion con foco en seguridad, trazabilidad y continuidad operativa."
      />

      <div class="grid gap-4 sm:grid-cols-3">
        <div class="card-lift-zone group h-full">
          <div
            v-reveal="{ delay: 80, variant: 'scale' }"
            class="card-lift-surface h-full rounded-md border border-steel-500/20 p-6 transition-[border-color,box-shadow,transform] duration-300 group-hover:border-signal-500/50 group-hover:shadow-xl group-hover:shadow-steel-800/12"
          >
            <p class="font-mono text-sm font-semibold text-signal-600">01</p>
            <h3 class="mt-4 font-display text-lg font-semibold">Ingenieria</h3>
            <p class="mt-3 text-sm leading-6 text-steel-700">
              Planificacion y criterios tecnicos definidos.
            </p>
          </div>
        </div>
        <div class="card-lift-zone group h-full">
          <div
            v-reveal="{ delay: 160, variant: 'scale' }"
            class="card-lift-surface h-full rounded-md border border-steel-500/20 p-6 transition-[border-color,box-shadow,transform] duration-300 group-hover:border-signal-500/50 group-hover:shadow-xl group-hover:shadow-steel-800/12"
          >
            <p class="font-mono text-sm font-semibold text-signal-600">02</p>
            <h3 class="mt-4 font-display text-lg font-semibold">Ejecucion</h3>
            <p class="mt-3 text-sm leading-6 text-steel-700">
              Equipos preparados para trabajar en campo.
            </p>
          </div>
        </div>
        <div class="card-lift-zone group h-full">
          <div
            v-reveal="{ delay: 240, variant: 'scale' }"
            class="card-lift-surface h-full rounded-md border border-steel-500/20 p-6 transition-[border-color,box-shadow,transform] duration-300 group-hover:border-signal-500/50 group-hover:shadow-xl group-hover:shadow-steel-800/12"
          >
            <p class="font-mono text-sm font-semibold text-signal-600">03</p>
            <h3 class="mt-4 font-display text-lg font-semibold">Continuidad</h3>
            <p class="mt-3 text-sm leading-6 text-steel-700">
              Seguridad, trazabilidad y soporte operativo.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
