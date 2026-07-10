type VitalMetric = {
  name: 'CLS' | 'INP' | 'LCP'
  value: number
  rating: 'good' | 'needs-improvement' | 'poor'
}

const rateMetric = (name: VitalMetric['name'], value: number): VitalMetric['rating'] => {
  const thresholds = {
    CLS: [0.1, 0.25],
    INP: [200, 500],
    LCP: [2500, 4000],
  }

  const [good, poor] = thresholds[name]

  if (value <= good) {
    return 'good'
  }

  if (value <= poor) {
    return 'needs-improvement'
  }

  return 'poor'
}

export default defineNuxtPlugin(() => {
  const emitMetric = (metric: VitalMetric) => {
    window.dispatchEvent(
      new CustomEvent('siscon:web-vital', {
        detail: metric,
      }),
    )
  }

  if (!('PerformanceObserver' in window)) {
    return
  }

  try {
    let clsValue = 0

    const clsObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as Array<PerformanceEntry & { value?: number; hadRecentInput?: boolean }>) {
        if (!entry.hadRecentInput) {
          clsValue += entry.value || 0
        }
      }
    })

    clsObserver.observe({ type: 'layout-shift', buffered: true })

    const lcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries()
      const lastEntry = entries[entries.length - 1]

      if (lastEntry) {
        emitMetric({
          name: 'LCP',
          value: lastEntry.startTime,
          rating: rateMetric('LCP', lastEntry.startTime),
        })
      }
    })

    lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true })

    const inpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries() as Array<PerformanceEntry & { duration?: number }>
      const worst = entries.reduce((max, entry) => Math.max(max, entry.duration || 0), 0)

      if (worst > 0) {
        emitMetric({
          name: 'INP',
          value: worst,
          rating: rateMetric('INP', worst),
        })
      }
    })

    inpObserver.observe({ type: 'event', buffered: true, durationThreshold: 40 })

    window.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        emitMetric({
          name: 'CLS',
          value: clsValue,
          rating: rateMetric('CLS', clsValue),
        })
      }
    })
  } catch {
    // Browser support varies; metrics are best-effort and must never affect UX.
  }
})
