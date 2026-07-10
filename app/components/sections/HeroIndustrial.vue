<script setup lang="ts">
import type { HeroContent } from '~/types/content'

defineProps<{
  hero: HeroContent
}>()

const heroRoot = ref<HTMLElement | null>(null)

useGsapHeroMotion(heroRoot)
useSubtleHeroParallax(heroRoot)
</script>

<template>
  <section
    ref="heroRoot"
    class="relative flex min-h-screen items-end overflow-hidden bg-ink-950 text-white"
  >
    <MediaVideo
      :asset="hero.media"
      video-class="hero-media absolute inset-0 h-full w-full object-cover opacity-58"
      data-hero-motion="media"
      data-parallax-media
    />
    <div class="absolute inset-0 bg-ink-950/58" />
    <div class="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,17,23,.95),rgba(11,17,23,.5),rgba(11,17,23,.2))]" />

    <div class="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-32 md:pb-24 lg:px-8">
      <div class="max-w-4xl">
        <p data-hero-motion="content" class="font-mono text-xs font-semibold uppercase text-signal-500">
          {{ hero.eyebrow }}
        </p>
        <h1
          data-hero-motion="content"
          class="mt-5 font-display text-4xl font-semibold leading-tight md:text-6xl lg:text-7xl"
        >
          {{ hero.title }}
        </h1>
        <p data-hero-motion="content" class="mt-6 max-w-2xl text-lg leading-8 text-white/76 md:text-xl">
          {{ hero.subtitle }}
        </p>
        <div data-hero-motion="content" class="mt-9 flex flex-col gap-3 sm:flex-row">
          <AppButton :href="hero.primaryCta.href" :variant="hero.primaryCta.variant">
            {{ hero.primaryCta.label }}
          </AppButton>
          <AppButton
            v-if="hero.secondaryCta"
            :href="hero.secondaryCta.href"
            :variant="hero.secondaryCta.variant"
          >
            {{ hero.secondaryCta.label }}
          </AppButton>
        </div>
      </div>

      <div class="mt-14 grid max-w-3xl gap-4 sm:grid-cols-3">
        <div
          v-for="stat in hero.stats"
          :key="stat.label"
          data-hero-motion="stat"
          class="border-l border-white/18 pl-4"
        >
          <p class="font-mono text-2xl font-semibold text-white">
            <AnimatedStatValue :value="stat.value" />
          </p>
          <p class="mt-1 text-sm text-white/62">{{ stat.label }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
