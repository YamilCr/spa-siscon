<script setup lang="ts">
import type { NavigationItem } from '~/types/content'

const { primaryNavigation, primaryCta, utilityNavigation } = useNavigation()
const route = useRoute()
const isSearchOpen = useState('site-search-open', () => false)
const isOpen = ref(false)
const isScrolled = ref(false)
const isSolidHeader = computed(() => isScrolled.value || isOpen.value)

const normalizePath = (path: string) => {
  if (path === '/') {
    return path
  }

  return path.replace(/\/$/, '')
}

const isNavItemActive = (item: NavigationItem) => {
  const currentPath = normalizePath(route.path)
  const itemPath = normalizePath(item.href)

  if (itemPath === '/') {
    return currentPath === '/'
  }

  return currentPath === itemPath || currentPath.startsWith(`${itemPath}/`)
}

const closeMenu = () => {
  isOpen.value = false
}

const toggleMenu = () => {
  isOpen.value = !isOpen.value
}

const openSearch = () => {
  isSearchOpen.value = true
  closeMenu()
}

watch(
  () => route.fullPath,
  () => closeMenu(),
)

watch(isOpen, (open) => {
  if (import.meta.client) {
    document.body.style.overflow = open ? 'hidden' : ''
  }
})

onMounted(() => {
  let ticking = false

  const updateScrolledState = () => {
    isScrolled.value = window.scrollY > 24
    ticking = false
  }

  const onScroll = () => {
    if (ticking) {
      return
    }

    ticking = true
    window.requestAnimationFrame(updateScrolledState)
  }

  const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      closeMenu()
    }
  }

  updateScrolledState()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', closeOnEscape)

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('keydown', closeOnEscape)
    document.body.style.overflow = ''
  })
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300"
    :class="
      isSolidHeader
        ? 'border-steel-500/14 bg-white/96 text-ink-950 shadow-[0_14px_34px_rgba(11,17,23,.10)] backdrop-blur-md'
        : 'border-white/10 bg-transparent text-white shadow-none'
    "
  >
    <div
      :class="[
        'mx-auto flex max-w-7xl items-center justify-between px-5 transition-[height] duration-300 lg:px-8',
        isScrolled || isOpen ? 'h-16' : 'h-20',
      ]"
    >
      <NuxtLink
        to="/"
        :class="[
          'inline-flex origin-left items-center gap-3 transition-transform duration-300',
          isScrolled || isOpen ? 'scale-[0.94]' : 'scale-100',
        ]"
        aria-label="Siscon Industry home"
      >
        <img
          :src="isSolidHeader ? '/media/logos/logo-dark.png' : '/media/logos/logo.png'"
          alt="Siscon Industry"
          :class="[
            'w-auto transition-[height] duration-300',
            isSolidHeader ? 'h-6' : 'h-7',
          ]"
        />
      </NuxtLink>

      <nav
        :class="[
          'hidden items-center transition-[gap] duration-300 lg:flex',
          isScrolled || isOpen ? 'gap-6' : 'gap-8',
        ]"
        aria-label="Navegacion principal"
      >
        <NuxtLink
          v-for="item in primaryNavigation"
          :key="item.href"
          :to="item.href"
          :aria-current="isNavItemActive(item) ? 'page' : undefined"
          :class="[
            'group relative px-1 font-semibold transition-[color,padding] duration-300 after:absolute after:inset-x-1 after:-bottom-1 after:h-0.5 after:origin-left after:bg-signal-500 after:transition-transform after:duration-300 hover:after:scale-x-100',
            isSolidHeader ? 'py-1.5 text-[0.82rem] hover:text-ink-950' : 'py-2 text-sm hover:text-white',
            isNavItemActive(item)
              ? isSolidHeader
                ? 'text-ink-950 after:scale-x-100'
                : 'text-white after:scale-x-100'
              : isSolidHeader
                ? 'text-steel-700 after:scale-x-0'
                : 'text-white/72 after:scale-x-0',
          ]"
        >
          <span class="inline-block transition-transform duration-300 group-hover:-translate-y-0.5">
            {{ item.label }}
          </span>
        </NuxtLink>
      </nav>

      <div class="hidden items-center gap-3 lg:flex">
        <button
          :class="[
            'inline-flex h-10 w-10 items-center justify-center border text-lg font-semibold transition',
            isSolidHeader
              ? 'border-steel-500/20 text-steel-700 hover:border-signal-500/50 hover:text-ink-950'
              : 'border-white/18 text-white/78 hover:border-white/38 hover:text-white',
          ]"
          type="button"
          aria-label="Abrir buscador"
          title="Buscar"
          @click="openSearch"
        >
          <span aria-hidden="true">⌕</span>
        </button>
        <NuxtLink
          v-for="item in utilityNavigation"
          :key="item.href"
          :to="item.href"
          :aria-current="isNavItemActive(item) ? 'page' : undefined"
          :class="[
            'inline-flex min-h-10 items-center border px-4 text-sm font-semibold transition',
            isNavItemActive(item)
              ? 'border-signal-500/70 bg-signal-500/12 text-ink-950'
              : isSolidHeader
                ? 'border-steel-500/20 text-steel-700 hover:border-signal-500/50 hover:text-ink-950'
                : 'border-white/18 text-white/78 hover:border-white/38 hover:text-white',
          ]"
        >
          {{ item.label }}
        </NuxtLink>
        <AppButton v-if="primaryCta" :href="primaryCta.href" variant="primary">
          {{ primaryCta.label }}
        </AppButton>
      </div>

      <div class="relative z-[70] flex items-center gap-2 lg:hidden">
        <button
          :class="[
            'inline-flex h-11 w-11 items-center justify-center border transition',
            isSolidHeader
              ? 'border-steel-500/20 text-ink-950 hover:border-signal-500/50'
              : 'border-white/20 text-white hover:border-white/40',
          ]"
          type="button"
          :aria-expanded="isOpen"
          aria-controls="mobile-navigation"
          :aria-label="isOpen ? 'Cerrar menu' : 'Abrir menu'"
          @click="toggleMenu"
        >
          <span class="relative block h-5 w-5" aria-hidden="true">
            <span
              :class="[
                'absolute left-0 top-1/2 h-0.5 w-5 bg-current transition duration-300',
                isOpen ? 'translate-y-0 rotate-45' : '-translate-y-2 rotate-0',
              ]"
            />
            <span
              :class="[
                'absolute left-0 top-1/2 h-0.5 w-5 bg-current transition duration-200',
                isOpen ? 'opacity-0' : 'opacity-100',
              ]"
            />
            <span
              :class="[
                'absolute left-0 top-1/2 h-0.5 w-5 bg-current transition duration-300',
                isOpen ? 'translate-y-0 -rotate-45' : 'translate-y-2 rotate-0',
              ]"
            />
          </span>
        </button>
      </div>
    </div>
  </header>

  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <button
        v-if="isOpen"
        class="fixed inset-0 z-40 bg-ink-950/72 backdrop-blur-sm lg:hidden"
        type="button"
        aria-label="Cerrar menu"
        @click="closeMenu"
      />
    </Transition>

    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="translate-x-full opacity-80"
      enter-to-class="translate-x-0 opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="translate-x-0 opacity-100"
      leave-to-class="translate-x-full opacity-80"
    >
      <aside
        v-if="isOpen"
        id="mobile-navigation"
        class="fixed right-0 top-0 z-50 flex h-dvh w-[min(86vw,24rem)] flex-col border-l border-white/10 bg-ink-950 px-6 pb-8 pt-24 text-white shadow-2xl lg:hidden"
      >
        <nav class="flex flex-1 flex-col gap-2" aria-label="Navegacion mobile">
          <button
            class="group mb-2 border-b border-white/10 py-4 text-left text-lg font-semibold text-white transition-colors duration-200 hover:text-signal-500"
            type="button"
            @click="openSearch"
          >
            <span class="flex w-full items-center justify-between transition-transform duration-300 group-hover:translate-x-1">
              <span>Buscar</span>
              <span aria-hidden="true">⌕</span>
            </span>
          </button>
          <NuxtLink
            v-for="item in primaryNavigation"
            :key="item.href"
            :to="item.href"
            :aria-current="isNavItemActive(item) ? 'page' : undefined"
            :class="[
              'group border-b px-3 py-4 text-lg font-semibold transition-colors duration-200 hover:text-signal-500',
              isNavItemActive(item)
                ? 'border-signal-500/60 bg-white/5 text-signal-500'
                : 'border-white/10 text-white',
            ]"
            @click="closeMenu"
          >
            <span class="inline-block transition-transform duration-300 group-hover:translate-x-1">
              {{ item.label }}
            </span>
          </NuxtLink>
          <NuxtLink
            v-for="item in utilityNavigation"
            :key="item.href"
            :to="item.href"
            :aria-current="isNavItemActive(item) ? 'page' : undefined"
            :class="[
              'group border-b px-3 py-4 text-lg font-semibold transition-colors duration-200 hover:text-signal-500',
              isNavItemActive(item)
                ? 'border-signal-500/60 bg-white/5 text-signal-500'
                : 'border-white/10 text-white',
            ]"
            @click="closeMenu"
          >
            <span class="inline-block transition-transform duration-300 group-hover:translate-x-1">
              {{ item.label }}
            </span>
          </NuxtLink>
        </nav>

        <AppButton
          v-if="primaryCta"
          :href="primaryCta.href"
          variant="primary"
          class="mt-6"
          @click="closeMenu"
        >
          {{ primaryCta.label }}
        </AppButton>
      </aside>
    </Transition>
  </Teleport>
</template>
