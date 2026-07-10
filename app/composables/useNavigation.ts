import { siteSettings } from '~/data/site'

export const useNavigation = () => {
  const primaryNavigation = computed(() =>
    siteSettings.navigation.filter((item) => !item.isPrimary && !item.isUtility),
  )

  const primaryCta = computed(() =>
    siteSettings.navigation.find((item) => item.isPrimary),
  )

  const utilityNavigation = computed(() =>
    siteSettings.navigation.filter((item) => item.isUtility),
  )

  return {
    primaryCta,
    primaryNavigation,
    utilityNavigation,
  }
}
