<script setup lang="ts">
import type { Project } from '~/types/content'

withDefaults(
  defineProps<{
    project: Project
    reveal?: boolean
    compact?: boolean
  }>(),
  {
    reveal: true,
    compact: false,
  },
)
</script>

<template>
  <div
    :id="project.slug"
    v-reveal="reveal ? { variant: 'scale' } : false"
    class="card-lift-zone group h-full"
  >
    <article
      class="card-lift-surface h-full overflow-hidden rounded-md border border-white/12 bg-white/5 text-white transition-[background-color,border-color,box-shadow,transform] duration-300 group-hover:border-signal-500/55 group-hover:bg-white/10 group-hover:shadow-2xl group-hover:shadow-ink-950/35"
    >
      <div :class="['relative overflow-hidden', compact ? 'aspect-[16/9]' : 'aspect-[16/10]']">
        <MediaImage
          :asset="project.media"
          img-class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] group-hover:translate-x-1"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-ink-950/62 via-ink-950/10 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-[.88]" />
        <span class="absolute left-4 top-4 translate-y-1 rounded-sm border border-white/18 bg-ink-950/72 px-2.5 py-1 font-mono text-xs font-semibold uppercase text-white opacity-0 backdrop-blur transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          {{ project.scope }}
        </span>
      </div>
      <div :class="compact ? 'p-5' : 'p-6'">
        <p class="font-mono text-xs font-semibold uppercase text-signal-500">
          {{ project.year }} / {{ project.location }} / {{ project.sector }}
        </p>
        <h3 class="mt-3 font-display text-xl font-semibold">
          {{ project.title }}
        </h3>
        <p v-if="!compact" class="mt-3 text-sm leading-6 text-white/66">
          {{ project.summary }}
        </p>

        <dl :class="[compact ? 'mt-5 space-y-3' : 'mt-6 space-y-4']">
          <div>
            <dt class="font-mono text-xs font-semibold uppercase text-white/42">Problema</dt>
            <dd :class="['mt-1 text-sm leading-6 text-white/74', compact && 'line-clamp-3']">
              {{ project.problem }}
            </dd>
          </div>
          <div v-if="!compact">
            <dt class="font-mono text-xs font-semibold uppercase text-white/42">Solucion</dt>
            <dd class="mt-1 text-sm leading-6 text-white/74">{{ project.solution }}</dd>
          </div>
          <div>
            <dt class="font-mono text-xs font-semibold uppercase text-signal-500">Resultado</dt>
            <dd :class="['mt-1 text-sm font-semibold leading-6 text-white', compact && 'line-clamp-2']">
              {{ project.result }}
            </dd>
          </div>
        </dl>

        <div v-if="!compact" class="mt-6 border-t border-white/10 pt-5">
          <p class="font-mono text-xs font-semibold uppercase text-white/42">
            Servicio aplicado
          </p>
          <p class="mt-2 text-sm font-semibold text-white">{{ project.appliedService }}</p>
        </div>

        <div v-if="!compact" class="mt-5 flex flex-wrap gap-2">
          <span
            v-for="service in project.services"
            :key="service"
            class="rounded-sm border border-white/15 px-2.5 py-1 text-xs font-semibold text-white/78"
          >
            {{ service }}
          </span>
        </div>

        <NuxtLink
          v-if="compact"
          :to="`/proyectos#${project.slug}`"
          class="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-signal-500"
        >
          Ver caso
          <span class="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">-&gt;</span>
        </NuxtLink>
      </div>
    </article>
  </div>
</template>
