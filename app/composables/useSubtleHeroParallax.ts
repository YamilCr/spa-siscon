export const useSubtleHeroParallax = (root: Ref<HTMLElement | null>) => {
  let frame = 0
  let startTimer = 0
  let media: HTMLElement | null = null
  let enabled = false

  const update = () => {
    frame = 0

    if (!enabled || !root.value || !media) {
      return
    }

    const rect = root.value.getBoundingClientRect()
    const viewportHeight = window.innerHeight || 1
    const progress = Math.min(Math.max((0 - rect.top) / viewportHeight, 0), 1)
    const offset = Math.round(progress * 14)

    media.style.transform = `translate3d(0, ${offset}px, 0) scale(1.015)`
  }

  const requestUpdate = () => {
    if (frame) {
      return
    }

    frame = window.requestAnimationFrame(update)
  }

  onMounted(() => {
    const element = root.value
    if (!element) {
      return
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canUseParallax = window.matchMedia('(min-width: 768px)').matches
    enabled = !prefersReducedMotion && canUseParallax
    media = element.querySelector<HTMLElement>('[data-parallax-media]')

    if (!enabled || !media) {
      return
    }

    startTimer = window.setTimeout(() => {
      update()
      window.addEventListener('scroll', requestUpdate, { passive: true })
      window.addEventListener('resize', requestUpdate)
    }, 1450)
  })

  onBeforeUnmount(() => {
    window.clearTimeout(startTimer)
    window.removeEventListener('scroll', requestUpdate)
    window.removeEventListener('resize', requestUpdate)

    if (frame) {
      window.cancelAnimationFrame(frame)
    }
  })
}
