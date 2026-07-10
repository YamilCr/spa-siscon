type RevealBinding =
  | number
  | false
  | {
      delay?: number
      variant?: 'up' | 'left' | 'scale' | 'fade'
    }

const getRevealOptions = (value?: RevealBinding) => {
  if (typeof value === 'number') {
    return { delay: value, variant: 'up' }
  }

  return {
    delay: value?.delay || 0,
    variant: value?.variant || 'up',
  }
}

export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | undefined

  const revealIfInViewport = (el: HTMLElement) => {
    const rect = el.getBoundingClientRect()
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight

    if (rect.top < viewportHeight * 0.92 && rect.bottom > 0) {
      el.classList.add('is-revealed')
      observer?.unobserve(el)
    }
  }

  const getObserver = () => {
    if (observer) {
      return observer
    }

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue
          }

          entry.target.classList.add('is-revealed')
          observer?.unobserve(entry.target)
        }
      },
      {
        rootMargin: '0px 0px -12% 0px',
        threshold: 0.14,
      },
    )

    return observer
  }

  nuxtApp.vueApp.directive<HTMLElement, RevealBinding>('reveal', {
    getSSRProps() {
      return {}
    },
    mounted(el, binding) {
      if (binding.value === false) {
        return
      }

      const options = getRevealOptions(binding.value)
      el.classList.add('reveal-item')
      el.dataset.reveal = options.variant
      el.style.setProperty('--reveal-delay', `${options.delay}ms`)

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        el.classList.add('is-revealed')
        return
      }

      getObserver().observe(el)
      window.requestAnimationFrame(() => revealIfInViewport(el))
      window.setTimeout(() => revealIfInViewport(el), 350)
    },
    beforeUnmount(el) {
      observer?.unobserve(el)
    },
  })
})
