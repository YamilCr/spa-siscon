<script setup lang="ts">
applyPageSeo({
  title: 'Intranet',
  description: 'Acceso interno para equipo, documentacion operativa y seguimiento.',
  noIndex: true,
})

const internalAreas = [
  {
    title: 'Operaciones',
    description: 'Seguimiento de obras, recursos, avances y documentacion de campo.',
  },
  {
    title: 'Documentacion tecnica',
    description: 'Procedimientos, planos, certificados y respaldos operativos.',
  },
  {
    title: 'Soporte interno',
    description: 'Canales de asistencia para equipos administrativos y tecnicos.',
  },
]
</script>

<template>
  <div >
    <PageVideoHero
      eyebrow="Acceso interno"
      title="Intranet operativa Siscon Industry."
      description=" Punto de entrada para equipo interno, documentacion tecnica y herramientas de
          seguimiento. En produccion se conectaria con autenticacion segura y permisos por rol.
       "
      :secondary-cta="{ label: 'Acceder a Intranet', href: '#proyectos', variant: 'secondary' }"
    />
    <!-- <section class="bg-zinc-100 py-20 md:py-28">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <SectionHeader
        eyebrow="Uso interno"
        title="Un acceso estrategico separado del flujo comercial."
        description="La intranet queda visible para el equipo sin distraer a clientes que llegan a cotizar o revisar servicios."
      />

      <div class="mt-12 grid gap-4 md:grid-cols-3">
        <article
          v-for="area in internalAreas"
          :key="area.title"
          class="rounded-md border border-steel-500/20 bg-white p-6"
        >
          <h2 class="font-display text-xl font-semibold text-ink-950">{{ area.title }}</h2>
          <p class="mt-3 text-sm leading-6 text-steel-700">{{ area.description }}</p>
        </article>
      </div>
    </div>
    </section> -->
  </div>
</template>
