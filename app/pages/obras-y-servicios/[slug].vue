<script setup lang="ts">
import { services } from '~/data/services'

const route = useRoute()
const slug = String(route.params.slug || '')
const service = services.find((item) => item.slug === slug)

if (!service) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Servicio no encontrado',
  })
}

const relatedServices = services
  .filter((item) => item.slug !== service.slug)
  .slice(0, 3)

const quoteHref = `/contacto?servicio=${service.slug}`

applyPageSeo({
  title: service.title,
  description: service.summary,
  ogImage: service.media,
  canonical: `/obras-y-servicios/${service.slug}`,
})
applySingleServiceSchema(service)
</script>

<template>
  <div>
    <PageVideoHero
      :eyebrow="service.category"
      :title="service.title"
      :description="service.summary"
      :primary-cta="{ label: 'Solicitar cotizacion', href: quoteHref, variant: 'primary' }"
      :secondary-cta="{ label: 'Ver alcance tecnico', href: '#alcance', variant: 'secondary' }"
    />

    <section class="bg-ink-950 px-5 pb-14 text-white lg:px-8">
    <div class="mx-auto grid max-w-7xl gap-3 sm:grid-cols-3">
      <div
        v-for="benefit in service.benefits"
        :key="benefit"
        v-reveal="{ variant: 'scale' }"
        class="border-l border-white/16 bg-white/5 px-5 py-4"
      >
        <p class="font-mono text-xs font-semibold uppercase text-signal-500">Beneficio</p>
        <p class="mt-2 text-sm font-semibold leading-6 text-white/84">{{ benefit }}</p>
      </div>
    </div>
    </section>

    <section id="alcance" class="bg-white py-20 md:py-28">
    <div class="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.86fr_1.14fr] lg:px-8">
      <SectionHeader
        eyebrow="Alcance tecnico"
        :title="`Que incluye ${service.title.toLowerCase()}`"
        description="Una ficha pensada para que el cliente entienda rapidamente el alcance, los beneficios y el tipo de respuesta operativa."
      />

      <div class="grid gap-5 md:grid-cols-2">
        <article
          v-for="(capability, index) in service.capabilities"
          :key="capability"
          v-reveal="{ delay: index * 80, variant: 'scale' }"
          class="rounded-md border border-steel-500/20 bg-zinc-100 p-6"
        >
          <p class="font-mono text-sm font-semibold text-signal-600">
            {{ String(index + 1).padStart(2, '0') }}
          </p>
          <h2 class="mt-4 font-display text-xl font-semibold text-ink-950">
            {{ capability }}
          </h2>
          <p class="mt-3 text-sm leading-6 text-steel-700">
            Coordinacion tecnica, recursos de campo y documentacion para ejecutar esta capacidad con trazabilidad.
          </p>
        </article>
      </div>
    </div>
    </section>

    <section class="bg-zinc-100 py-20 md:py-28">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <SectionHeader
        eyebrow="Como trabajamos"
        title="De la necesidad tecnica a una intervencion clara en campo."
        description="El objetivo es reducir incertidumbre, ordenar recursos y sostener una ejecucion segura."
      />

      <div class="mt-12 grid gap-5 lg:grid-cols-4">
        <article
          v-for="(step, index) in [
            ['Relevamiento', 'Condiciones de planta, interferencias, prioridad y alcance.'],
            ['Plan tecnico', 'Recursos, metodologia, seguridad, tiempos y criterios de calidad.'],
            ['Ejecucion', 'Coordinacion operativa, control de avance y comunicacion con el cliente.'],
            ['Cierre', 'Validacion, documentacion, trazabilidad y soporte posterior.'],
          ]"
          :key="step[0]"
          v-reveal="{ delay: index * 90, variant: 'up' }"
          class="rounded-md border border-steel-500/20 bg-white p-6"
        >
          <p class="font-mono text-sm font-semibold text-signal-600">
            {{ String(index + 1).padStart(2, '0') }}
          </p>
          <h2 class="mt-5 font-display text-xl font-semibold text-ink-950">{{ step[0] }}</h2>
          <p class="mt-3 text-sm leading-6 text-steel-700">{{ step[1] }}</p>
        </article>
      </div>
    </div>
    </section>

    <section class="bg-ink-950 py-20 text-white md:py-28">
    <div class="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
      <div>
        <SectionHeader
          eyebrow="Consulta tecnica"
          :title="`Coordinar ${service.title.toLowerCase()}`"
          description="Compartinos el tipo de planta, ubicacion, urgencia y alcance estimado. Respondemos con una orientacion inicial para avanzar."
          theme="dark"
        />
        <div class="mt-8">
          <AppButton :href="quoteHref">Solicitar cotizacion</AppButton>
        </div>
      </div>

      <div class="grid gap-4 md:grid-cols-3">
        <div
          v-for="benefit in service.benefits"
          :key="benefit"
          v-reveal="{ variant: 'scale' }"
          class="rounded-md border border-white/12 bg-white/5 p-6"
        >
          <p class="font-mono text-xs font-semibold uppercase text-signal-500">Resultado</p>
          <p class="mt-4 font-display text-lg font-semibold leading-7">{{ benefit }}</p>
        </div>
      </div>
    </div>
    </section>

    <section class="bg-white py-20 md:py-28">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <SectionHeader
        eyebrow="Servicios relacionados"
        title="Otras capacidades que suelen complementar este alcance."
      />

      <div class="mt-12 grid gap-5 md:grid-cols-3">
        <ServiceCard
          v-for="related in relatedServices"
          :key="related.slug"
          :service="related"
        />
      </div>
    </div>
    </section>
  </div>
</template>
