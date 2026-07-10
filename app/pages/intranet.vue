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
  <div>
    <section class="bg-ink-950 px-5 pb-20 pt-36 text-white lg:px-8">
    <div class="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
      <div>
        <p class="font-mono text-xs font-semibold uppercase text-signal-500">Acceso interno</p>
        <h1 class="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight md:text-6xl">
          Intranet operativa Siscon Industry.
        </h1>
        <p class="mt-6 max-w-2xl text-lg leading-8 text-white/68">
          Punto de entrada para equipo interno, documentacion tecnica y herramientas de
          seguimiento. En produccion se conectaria con autenticacion segura y permisos por rol.
        </p>
      </div>

      <div class="rounded-md border border-white/12 bg-white p-6 text-ink-950">
        <div class="border-b border-steel-500/15 pb-5">
          <p class="font-mono text-xs font-semibold uppercase text-signal-600">Portal seguro</p>
          <h2 class="mt-3 font-display text-2xl font-semibold">Acceder al panel interno</h2>
          <p class="mt-3 text-sm leading-6 text-steel-700">
            Demo preparada para integrar SSO, usuarios internos o un panel privado existente.
          </p>
        </div>

        <form class="mt-6 space-y-4">
          <label class="block">
            <span class="text-sm font-semibold text-steel-800">Email corporativo</span>
            <input
              class="mt-2 h-12 w-full rounded-md border border-steel-500/25 px-3 outline-none transition focus:border-signal-500"
              type="email"
              autocomplete="email"
              placeholder="usuario@sisconindustry.com.ar"
            />
          </label>

          <label class="block">
            <span class="text-sm font-semibold text-steel-800">Clave</span>
            <input
              class="mt-2 h-12 w-full rounded-md border border-steel-500/25 px-3 outline-none transition focus:border-signal-500"
              type="password"
              autocomplete="current-password"
              placeholder="Solo demo"
            />
          </label>

          <AppButton disabled>Acceso demo</AppButton>
        </form>
      </div>
    </div>
    </section>

    <section class="bg-zinc-100 py-20 md:py-28">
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
    </section>
  </div>
</template>
