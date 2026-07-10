<script setup lang="ts">
const isVisible = ref(false)
let frame = 0

const updateVisibility = () => {
  if (frame) {
    return
  }

  frame = window.requestAnimationFrame(() => {
    isVisible.value = window.scrollY > 620
    frame = 0
  })
}

const scrollToTop = () => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  window.scrollTo({
    top: 0,
    behavior: reducedMotion ? 'auto' : 'smooth',
  })
}

onMounted(() => {
  updateVisibility()
  window.addEventListener('scroll', updateVisibility, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateVisibility)

  if (frame) {
    window.cancelAnimationFrame(frame)
  }
})
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="translate-y-3 scale-95 opacity-0"
    enter-to-class="translate-y-0 opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="translate-y-0 opacity-100"
    leave-to-class="translate-y-3 scale-95 opacity-0"
  >
    <button
      v-if="isVisible"
      class="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-md border border-white/16 bg-ink-950 text-white shadow-lg shadow-ink-950/25 transition-[background-color,border-color,box-shadow,transform] duration-[250ms] hover:-translate-y-1 hover:border-signal-500/55 hover:bg-steel-800 hover:shadow-xl hover:shadow-signal-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-500 md:bottom-7 md:right-7"
      type="button"
      aria-label="Volver al inicio de la pagina"
      title="Volver al inicio"
      @click="scrollToTop"
    >
      <svg
        class="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 19V5m0 0-6 6m6-6 6 6"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
  </Transition>
</template>
