<script setup lang="ts">
import { siteSettings } from '~/data/site'

withDefaults(
  defineProps<{
    showLabel?: boolean
  }>(),
  {
    showLabel: false,
  },
)

const whatsappHref = computed(() => {
  const message = encodeURIComponent(
    'Hola, quiero consultar por una obra o servicio industrial.',
  )

  return `${siteSettings.whatsapp}?text=${message}`
})
</script>

<template>
  <a
    :href="whatsappHref"
    class="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-success-500/35 bg-success-500 text-ink-950 transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-success-500"
    :class="showLabel ? 'px-4 text-sm font-bold' : 'h-11 w-11'"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Consultar por WhatsApp"
    title="WhatsApp"
  >
    <svg
      class="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M20.5 11.8a8.2 8.2 0 0 1-12.1 7.2l-4.1 1.1 1.1-4a8.1 8.1 0 1 1 15.1-4.3Z"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M9.1 8.1c.2-.5.4-.5.7-.5h.5c.2 0 .4 0 .5.4l.7 1.7c.1.3.1.5-.1.7l-.4.5c-.1.1-.2.3 0 .5.4.8 1.1 1.6 2 2.1.2.1.4.1.5-.1l.6-.7c.2-.2.4-.3.7-.2l1.6.8c.3.1.4.3.4.6 0 .7-.6 1.5-1.2 1.7-.7.3-2 .1-3.6-.8-1.8-1-3.3-2.6-4.1-4.4-.6-1.4-.3-2.1-.1-2.3Z"
        fill="currentColor"
      />
    </svg>
    <span v-if="showLabel">WhatsApp</span>
  </a>
</template>
