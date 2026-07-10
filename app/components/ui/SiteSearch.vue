<script setup lang="ts">
import { publicSearchItems, type PublicSearchItem, type PublicSearchType } from '~/data/search'

const route = useRoute()
const isOpen = useState('site-search-open', () => false)
const query = ref('')
const searchInput = ref<HTMLInputElement | null>(null)

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

const scoreItem = (item: PublicSearchItem, normalizedQuery: string) => {
  const title = normalize(item.title)
  const description = normalize(item.description)
  const keywords = normalize(item.keywords.join(' '))

  let score = 0

  if (title === normalizedQuery) {
    score += 80
  }

  if (title.includes(normalizedQuery)) {
    score += 45
  }

  if (description.includes(normalizedQuery)) {
    score += 22
  }

  if (keywords.includes(normalizedQuery)) {
    score += 16
  }

  for (const token of normalizedQuery.split(/\s+/).filter(Boolean)) {
    if (title.includes(token)) {
      score += 12
    }

    if (description.includes(token)) {
      score += 6
    }

    if (keywords.includes(token)) {
      score += 4
    }
  }

  return score
}

const closeSearch = () => {
  isOpen.value = false
  query.value = ''
}

const groupedResults = computed(() => {
  const normalizedQuery = normalize(query.value.trim())
  const source = normalizedQuery
    ? publicSearchItems
        .map((item) => ({
          item,
          score: scoreItem(item, normalizedQuery),
        }))
        .filter((entry) => entry.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 9)
        .map((entry) => entry.item)
    : publicSearchItems.slice(0, 7)

  return source.reduce<Record<PublicSearchType, PublicSearchItem[]>>(
    (groups, item) => {
      groups[item.type].push(item)
      return groups
    },
    {
      Servicio: [],
      Proyecto: [],
      Sector: [],
      Pagina: [],
    },
  )
})

const hasResults = computed(() =>
  Object.values(groupedResults.value).some((items) => items.length > 0),
)

const resultDelay = (index: number) => `${Math.min(index * 34, 240)}ms`

watch(isOpen, async (open) => {
  if (!import.meta.client) {
    return
  }

  document.body.style.overflow = open ? 'hidden' : ''

  if (open) {
    await nextTick()
    searchInput.value?.focus()
  }
})

watch(
  () => route.fullPath,
  () => closeSearch(),
)

onMounted(() => {
  const onKeydown = (event: KeyboardEvent) => {
    const isSearchShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k'

    if (isSearchShortcut) {
      event.preventDefault()
      isOpen.value = true
    }

    if (event.key === 'Escape') {
      closeSearch()
    }
  }

  window.addEventListener('keydown', onKeydown)

  onBeforeUnmount(() => {
    window.removeEventListener('keydown', onKeydown)
    document.body.style.overflow = ''
  })
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-[220ms]"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-150"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen"
        class="fixed inset-0 z-[90] bg-ink-950/78 px-4 py-6 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="site-search-title"
        @click.self="closeSearch"
      >
        <div class="site-search-panel mx-auto flex max-h-[min(42rem,calc(100dvh-3rem))] max-w-3xl flex-col overflow-hidden rounded-md border border-white/12 bg-white shadow-2xl">
          <div class="border-b border-steel-500/15 p-4">
            <div class="flex items-center justify-between gap-4">
              <div>
                <p class="font-mono text-xs font-semibold uppercase text-signal-600">
                  Busqueda general
                </p>
                <h2 id="site-search-title" class="mt-1 font-display text-xl font-semibold">
                  Buscar en Siscon Industry
                </h2>
              </div>
              <button
                class="inline-flex h-10 w-10 items-center justify-center rounded-md border border-steel-500/20 text-xl text-steel-800 transition hover:border-steel-500/40"
                type="button"
                aria-label="Cerrar buscador"
                @click="closeSearch"
              >
                <span aria-hidden="true">x</span>
              </button>
            </div>

            <label class="mt-4 block">
              <span class="sr-only">Buscar servicios, proyectos o capacidades</span>
              <input
                ref="searchInput"
                v-model="query"
                class="h-12 w-full rounded-md border border-steel-500/25 px-4 text-base outline-none transition focus:border-signal-500"
                type="search"
                placeholder="Buscar servicios, proyectos o capacidades..."
                autocomplete="off"
              />
            </label>
          </div>

          <div class="overflow-y-auto p-4">
            <div v-if="hasResults" class="space-y-6">
              <section
                v-for="(items, group) in groupedResults"
                v-show="items.length"
                :key="group"
              >
                <h3 class="font-mono text-xs font-semibold uppercase text-steel-500">
                  {{ group }}
                </h3>
                <div class="mt-2 divide-y divide-steel-500/12 overflow-hidden rounded-md border border-steel-500/15">
                  <NuxtLink
                    v-for="(item, index) in items"
                    :key="item.id"
                    :to="item.href"
                    class="search-result-item block bg-white p-4 transition hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-signal-500"
                    :style="{ '--search-result-delay': resultDelay(index) }"
                    @click="closeSearch"
                  >
                    <div class="flex items-start justify-between gap-4">
                      <div>
                        <p class="font-display text-base font-semibold text-ink-950">
                          {{ item.title }}
                        </p>
                        <p class="mt-1 text-sm leading-6 text-steel-700">
                          {{ item.description }}
                        </p>
                      </div>
                      <span class="shrink-0 rounded-sm bg-zinc-100 px-2 py-1 text-xs font-semibold text-steel-700">
                        {{ item.type }}
                      </span>
                    </div>
                  </NuxtLink>
                </div>
              </section>
            </div>

            <div v-else class="rounded-md border border-dashed border-steel-500/25 p-6 text-center">
              <p class="font-display text-lg font-semibold text-ink-950">Sin resultados</p>
              <p class="mt-2 text-sm leading-6 text-steel-700">
                Proba con terminos como piping, mantenimiento, energia, proyectos o cotizacion.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
