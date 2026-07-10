<script setup lang="ts">
defineProps<{
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  theme?: 'light' | 'dark'
  as?: 'h1' | 'h2'
}>()
</script>

<template>
  <div
    v-reveal
    :class="['max-w-3xl', align === 'center' ? 'mx-auto text-center' : '']"
  >
    <p
      v-if="eyebrow"
      :class="[
        'font-mono text-xs font-semibold uppercase tracking-normal',
        theme === 'dark' ? 'text-signal-500' : 'text-signal-600',
      ]"
    >
      {{ eyebrow }}
    </p>
    <component
      :is="as || 'h2'"
      :class="[
        'mt-3 font-display text-3xl font-semibold leading-tight md:text-5xl',
        theme === 'dark' ? 'text-white' : 'text-ink-950',
      ]"
    >
      {{ title }}
    </component>
    <p
      v-if="description"
      :class="[
        'mt-5 text-base leading-7 md:text-lg',
        theme === 'dark' ? 'text-white/68' : 'text-steel-700',
      ]"
    >
      {{ description }}
    </p>
  </div>
</template>
