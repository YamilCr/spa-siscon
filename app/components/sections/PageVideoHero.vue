<script setup lang="ts">
import type { Cta } from '~/types/content'
import type { MediaAsset } from '~/types/media'
import { mediaAssets } from '~/data/media'

withDefaults(
  defineProps<{
    eyebrow: string
    title: string
    description: string
    video?: MediaAsset
    primaryCta?: Cta
    secondaryCta?: Cta
    minHeightClass?: string
  }>(),
  {
    video: () => mediaAssets.heroVideo,
    primaryCta: undefined,
    secondaryCta: undefined,
    minHeightClass: 'min-h-[68vh]',
  },
)

const heroRoot = ref<HTMLElement | null>(null)

useGsapHeroMotion(heroRoot)
useSubtleHeroParallax(heroRoot)
</script>

<template>
  <section
    ref="heroRoot"
    :class="[
      'relative flex items-end overflow-hidden bg-ink-950 px-5 pb-16 pt-36 text-white md:pb-20 lg:px-8',
      minHeightClass,
    ]"
  >
    <MediaVideo
      :asset="video"
      video-class="hero-media absolute inset-0 h-full w-full object-cover opacity-50"
      data-hero-motion="media"
      data-parallax-media
    />
    <div class="absolute inset-0 bg-ink-950/68" />
    <div class="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,17,23,.96),rgba(11,17,23,.62),rgba(11,17,23,.28))]" />

    <div class="relative mx-auto w-full max-w-7xl">
      <div class="max-w-4xl">
        <p data-hero-motion="content" class="font-mono text-xs font-semibold uppercase text-signal-500">
          {{ eyebrow }}
        </p>
        <h1 data-hero-motion="content" class="mt-5 font-display text-4xl font-semibold leading-tight md:text-6xl">
          {{ title }}
        </h1>
        <p data-hero-motion="content" class="mt-6 max-w-3xl text-lg leading-8 text-white/74">
          {{ description }}
        </p>
        <div
          v-if="primaryCta || secondaryCta"
          data-hero-motion="content"
          class="mt-9 flex flex-col gap-3 sm:flex-row"
        >
          <AppButton
            v-if="primaryCta"
            :href="primaryCta.href"
            :variant="primaryCta.variant"
          >
            {{ primaryCta.label }}
          </AppButton>
          <AppButton
            v-if="secondaryCta"
            :href="secondaryCta.href"
            :variant="secondaryCta.variant || 'secondary'"
          >
            {{ secondaryCta.label }}
          </AppButton>
        </div>
      </div>
    </div>
  </section>
</template>
