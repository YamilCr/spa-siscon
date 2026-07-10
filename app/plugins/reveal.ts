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
  const pendingElements = new Set<HTMLElement>()
  let checkScheduled = false
  let listenersAttached = false

  const detachCheckListeners = () => {
    if (!listenersAttached || pendingElements.size > 0) {
      return
    }

    window.removeEventListener('scroll', schedulePendingCheck)
    window.removeEventListener('resize', schedulePendingCheck)
    listenersAttached = false
  }

  const revealElement = (el: HTMLElement) => {
    el.classList.add('is-revealed')
    observer?.unobserve(el)
    pendingElements.delete(el)
    detachCheckListeners()
  }

  const revealIfInViewport = (el: HTMLElement) => {
    const rect = el.getBoundingClientRect()
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight

    if (rect.top < viewportHeight * 0.92) {
      revealElement(el)
    }
  }

  function schedulePendingCheck() {
    if (checkScheduled) {
      return
    }

    checkScheduled = true
    window.requestAnimationFrame(() => {
      checkScheduled = false
      for (const el of pendingElements) {
        revealIfInViewport(el)
      }
    })
  }

  const ensureCheckListeners = () => {
    if (listenersAttached) {
      return
    }

    window.addEventListener('scroll', schedulePendingCheck, { passive: true })
    window.addEventListener('resize', schedulePendingCheck, { passive: true })
    listenersAttached = true
  }

  const getObserver = () => {
    if (observer) {
      return observer
    }

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting && entry.boundingClientRect.top >= 0) {
            continue
          }

          revealElement(entry.target as HTMLElement)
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

      pendingElements.add(el)
      ensureCheckListeners()
      getObserver().observe(el)
      window.requestAnimationFrame(() => revealIfInViewport(el))
      window.setTimeout(() => revealIfInViewport(el), 350)
    },
    beforeUnmount(el) {
      observer?.unobserve(el)
      pendingElements.delete(el)
      detachCheckListeners()
    },
  })
})
