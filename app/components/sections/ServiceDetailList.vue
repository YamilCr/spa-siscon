<script setup lang="ts">
import type { Service } from '~/types/content'

defineProps<{
  services: Service[]
}>()
</script>

<template>
  <section class="bg-zinc-100 py-20 md:py-28">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <SectionHeader
        eyebrow="Detalle por categoria"
        title="Cada servicio combina alcance tecnico, beneficios y capacidades de ejecucion."
        description="El detalle ayuda a identificar rapidamente que incluye cada linea y que valor aporta a la operacion."
      />

      <div class="mt-12 space-y-6">
        <article
          v-for="(service, index) in services"
          :key="service.slug"
          class="grid overflow-hidden rounded-md border border-steel-500/20 bg-white lg:grid-cols-[0.78fr_1.22fr]"
        >
          <div :class="['aspect-[4/3] overflow-hidden lg:aspect-auto', index % 2 === 1 ? 'lg:order-2' : '']">
            <MediaImage
              :asset="service.media"
              img-class="h-full w-full object-cover"
            />
          </div>

          <div class="p-6 md:p-8">
            <p class="font-mono text-xs font-semibold uppercase text-signal-600">
              {{ service.category }}
            </p>
            <h3 class="mt-3 font-display text-2xl font-semibold text-ink-950">
              {{ service.title }}
            </h3>
            <p class="mt-4 max-w-2xl text-base leading-7 text-steel-700">
              {{ service.summary }}
            </p>

            <div class="mt-7 grid gap-6 md:grid-cols-2">
              <div>
                <h4 class="font-display text-sm font-semibold uppercase text-ink-950">
                  Capacidades
                </h4>
                <ul class="mt-3 space-y-2">
                  <li
                    v-for="capability in service.capabilities"
                    :key="capability"
                    class="flex gap-3 text-sm leading-6 text-steel-700"
                  >
                    <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-signal-500" />
                    {{ capability }}
                  </li>
                </ul>
              </div>

              <div>
                <h4 class="font-display text-sm font-semibold uppercase text-ink-950">
                  Beneficios
                </h4>
                <ul class="mt-3 space-y-2">
                  <li
                    v-for="benefit in service.benefits"
                    :key="benefit"
                    class="flex gap-3 text-sm leading-6 text-steel-700"
                  >
                    <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-electric-500" />
                    {{ benefit }}
                  </li>
                </ul>
              </div>
            </div>

            <div class="mt-8 flex flex-col gap-3 sm:flex-row">
              <AppButton :href="`/obras-y-servicios/${service.slug}`" variant="dark">
                Ver ficha tecnica
              </AppButton>
              <AppButton :href="`/contacto?servicio=${service.slug}`" variant="ghost">
                Consultar
              </AppButton>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
