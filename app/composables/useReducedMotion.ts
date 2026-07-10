export const useReducedMotion = () => {
  const prefersReducedMotion = ref(false)

  onMounted(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => {
      prefersReducedMotion.value = query.matches
    }

    updatePreference()
    query.addEventListener('change', updatePreference)

    onBeforeUnmount(() => {
      query.removeEventListener('change', updatePreference)
    })
  })

  return {
    prefersReducedMotion,
  }
}
