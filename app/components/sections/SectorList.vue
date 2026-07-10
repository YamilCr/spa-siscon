<script setup lang="ts">
import type { Sector } from '~/types/content'

defineProps<{
  sectors: Sector[]
}>()
</script>

<template>
  <section id="sectores" class="bg-white py-20 md:py-28">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <div class="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeader
          eyebrow="Sectores"
          title="Una comunicacion preparada para distintos entornos industriales."
          description="Los sectores ayudan a que cada decisor encuentre rapido el contexto donde la empresa puede aportar valor."
        />

        <div class="grid gap-4 sm:grid-cols-2">
          <article
            v-for="sector in sectors"
            :key="sector.slug"
            class="rounded-md border border-steel-500/20 p-6"
          >
            <h3 class="font-display text-xl font-semibold text-ink-950">{{ sector.title }}</h3>
            <p class="mt-3 text-sm leading-6 text-steel-700">{{ sector.summary }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
