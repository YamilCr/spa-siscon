<script setup lang="ts">
const props = defineProps<{
  value: string
}>()

const root = ref<HTMLElement | null>(null)
const displayValue = ref(props.value)

const parseValue = (value: string) => {
  const match = value.match(/^([^0-9]*)(\d+)(.*)$/)
  if (!match) {
    return undefined
  }

  return {
    prefix: match[1],
    target: Number(match[2]),
    suffix: match[3],
  }
}

onMounted(() => {
  const parsed = parseValue(props.value)
  const element = root.value

  if (!parsed || !element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    displayValue.value = props.value
    return
  }

  let frame = 0
  let started = false
  const duration = 920

  const animate = () => {
    if (started) {
      return
    }

    started = true
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(parsed.target * eased)

      displayValue.value = `${parsed.prefix}${current}${parsed.suffix}`

      if (progress < 1) {
        frame = window.requestAnimationFrame(tick)
        return
      }

      displayValue.value = props.value
    }

    frame = window.requestAnimationFrame(tick)
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) {
        return
      }

      animate()
      observer.disconnect()
    },
    { threshold: 0.5 },
  )

  observer.observe(element)

  onBeforeUnmount(() => {
    observer.disconnect()
    window.cancelAnimationFrame(frame)
  })
})
</script>

<template>
  <span ref="root">{{ displayValue }}</span>
</template>
