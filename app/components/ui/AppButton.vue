<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    href?: string
    disabled?: boolean
    variant?: 'primary' | 'secondary' | 'ghost' | 'dark'
  }>(),
  {
    disabled: false,
    href: undefined,
    variant: 'primary',
  },
)

const classes = computed(() => {
  const base =
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60'

  const variants = {
    primary:
      'cta-focus-pulse bg-signal-500 text-white shadow-sm shadow-signal-500/25 hover:bg-signal-600 focus-visible:outline-signal-500',
    secondary:
      'border border-current bg-transparent text-current hover:bg-white/10 focus-visible:outline-current',
    ghost: 'px-0 text-current hover:text-signal-500 focus-visible:outline-current',
    dark: 'bg-ink-950 text-white hover:bg-steel-800 focus-visible:outline-ink-950',
  }

  return `${base} ${variants[props.variant]}`
})
</script>

<template>
  <NuxtLink v-if="href && !disabled" :to="href" :class="classes">
    <slot />
    <span aria-hidden="true">-&gt;</span>
  </NuxtLink>
  <button v-else type="submit" :disabled="disabled" :class="classes">
    <slot />
  </button>
</template>
