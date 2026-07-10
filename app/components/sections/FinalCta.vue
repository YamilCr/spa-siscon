<script setup lang="ts">
import { siteSettings } from '~/data/site'
</script>

<template>
  <section class="bg-white py-20 md:py-28">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <div class="rounded-md bg-ink-950 px-6 py-12 text-white md:px-12">
        <div class="max-w-3xl">
          <p class="font-mono text-xs font-semibold uppercase text-signal-500">
            Contacto tecnico
          </p>
          <h2 class="mt-4 font-display text-3xl font-semibold leading-tight md:text-5xl">
            Conversemos sobre una obra, mantenimiento o servicio industrial.
          </h2>
          <p class="mt-5 text-lg leading-8 text-white/68">
            Nuestro equipo tecnico puede revisar el alcance, la ubicacion y la urgencia para
            orientar el proximo paso comercial.
          </p>
          <div class="mt-8">
            <AppButton href="/contacto" variant="primary">Solicitar cotizacion</AppButton>
          </div>
          <p class="mt-6 max-w-2xl text-sm leading-6 text-white/58">
            Para enviar tu CV o presentarte para futuras busquedas, escribinos a
            <a
              :href="`mailto:${siteSettings.contactEmail}`"
              class="font-semibold text-white underline decoration-signal-500/70 underline-offset-4 transition hover:text-signal-500"
            >
              {{ siteSettings.contactEmail }}
            </a>
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
