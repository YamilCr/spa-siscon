export const useGsapHeroMotion = (root: Ref<HTMLElement | null>) => {
  let context: { revert: () => void } | undefined
  let cancelled = false

  onMounted(async () => {
    const element = root.value
    if (!element) {
      return
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      return
    }

    const { gsap } = await import('gsap')
    if (cancelled || !root.value) {
      return
    }

    context = gsap.context(() => {
      const media = element.querySelector('[data-hero-motion="media"]')
      const content = Array.from(
        element.querySelectorAll<HTMLElement>('[data-hero-motion="content"]'),
      )
      const stats = Array.from(
        element.querySelectorAll<HTMLElement>('[data-hero-motion="stat"]'),
      )

      if (media) {
        gsap.fromTo(
          media,
          { scale: 1.045, opacity: 0.44 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.45,
            ease: 'power3.out',
          },
        )
      }

      if (content.length > 0) {
        gsap.fromTo(
          content,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            ease: 'power3.out',
            stagger: 0.08,
            delay: 0.1,
          },
        )
      }

      if (stats.length > 0) {
        gsap.fromTo(
          stats,
          { x: -16, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.62,
            ease: 'power2.out',
            stagger: 0.09,
            delay: 0.42,
          },
        )
      }
    }, element)
  })

  onBeforeUnmount(() => {
    cancelled = true
    context?.revert()
  })
}
