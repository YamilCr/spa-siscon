<script setup lang="ts">
import type { Service } from '~/types/content'

defineProps<{
  service: Service
}>()
</script>

<template>
  <article
    v-reveal="{ variant: 'scale' }"
    class="group overflow-hidden rounded-md border border-steel-500/20 bg-white transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1.5 hover:border-signal-500/60 hover:shadow-xl hover:shadow-steel-800/14"
  >
    <div class="relative aspect-[4/3] overflow-hidden bg-zinc-100">
      <MediaImage
        :asset="service.media"
        img-class="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
      />
      <div class="absolute inset-0 bg-ink-950/0 transition-colors duration-300 group-hover:bg-ink-950/10" />
    </div>
    <div class="p-6">
      <p class="font-mono text-xs font-semibold uppercase text-signal-600">
        {{ service.category }}
      </p>
      <h3 class="mt-3 font-display text-xl font-semibold text-ink-950">
        {{ service.title }}
      </h3>
      <p class="mt-3 text-sm leading-6 text-steel-700">
        {{ service.summary }}
      </p>
      <div class="mt-5 flex flex-wrap gap-2">
        <span
          v-for="capability in service.capabilities"
          :key="capability"
          class="rounded-sm bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-steel-800"
        >
          {{ capability }}
        </span>
      </div>
      <div class="mt-6">
        <NuxtLink
          :to="`/obras-y-servicios/${service.slug}`"
          class="inline-flex items-center gap-2 text-sm font-bold text-ink-950 transition hover:text-signal-600"
        >
          Ver servicio
          <span class="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">-&gt;</span>
        </NuxtLink>
      </div>
    </div>
  </article>
</template>
