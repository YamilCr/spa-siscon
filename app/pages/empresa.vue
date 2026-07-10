<script setup lang="ts">
applyPageSeo({
  title: 'Empresa',
  description:
    'Siscon Industry integra ingenieria, obras y servicios industriales desde Comodoro Rivadavia hacia la region patagonica y el NOA.',
  ogImage: {
    id: 'og-company',
    provider: 'local',
    type: 'image',
    src: '/media/hero/poster.jpg',
    alt: 'Empresa industrial Siscon',
  },
})

const stats = [
  { value: '2001', label: 'Ano de fundacion' },
  { value: '5', label: 'Provincias operativas' },
  { value: '100%', label: 'Capital argentino' },
]

const regionalScope = [
  'Base historica en Comodoro Rivadavia, dentro de la Cuenca del Golfo San Jorge.',
  'Presencia operativa en Chubut, Santa Cruz, Neuquen, Rio Negro y Salta.',
  'Oficinas en Comodoro Rivadavia y Cipolletti para atender proyectos regionales.',
]

const pillars = [
  {
    title: 'Calidad tecnica',
    description:
      'Procesos, documentacion y criterios de ejecucion orientados a entregar obras y servicios industriales confiables.',
  },
  {
    title: 'Seguridad operativa',
    description:
      'Planificacion, relevamientos y control de interferencias para reducir riesgos durante la ejecucion en campo.',
  },
  {
    title: 'Eficiencia e innovacion',
    description:
      'Incorporacion de tecnologia, automatizacion y mejora de procesos para responder a operaciones mas exigentes.',
  },
]

const process = [
  ['Contacto inicial', 'Entendemos necesidad, ubicacion, urgencia y alcance preliminar.'],
  ['Relevamiento', 'Analizamos condiciones de obra, interferencias, recursos y prioridades.'],
  ['Propuesta tecnica', 'Definimos metodologia, tiempos, seguridad, materiales y equipo de trabajo.'],
  ['Ejecucion y cierre', 'Coordinamos campo, control de avance, documentacion y soporte posterior.'],
]
</script>

<template>
  <div>
    <PageVideoHero
      eyebrow="Empresa"
      title="Empresa argentina de ingenieria, obras y servicios industriales desde 2001."
      description="Siscon Industry combina experiencia tecnica, capacidad operativa y presencia regional para acompanar proyectos de Oil & Gas, mineria y energia."
      :primary-cta="{ label: 'Solicitar cotizacion', href: '/contacto', variant: 'primary' }"
      :secondary-cta="{ label: 'Ver servicios', href: '/obras-y-servicios', variant: 'secondary' }"
    />

    <section class="bg-white py-20 md:py-28">
    <div class="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.82fr_1.18fr] lg:px-8">
      <div>
        <SectionHeader
          eyebrow="Trayectoria"
          title="Desde 2001, una empresa orientada a resolver necesidades reales de la industria."
          description="Siscon Industry se consolida como proveedor de obras, servicios y provision de equipos para operaciones que necesitan respuesta tecnica, coordinacion y continuidad."
        />
        <div class="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          <div
            v-for="stat in stats"
            :key="stat.label"
            v-reveal="{ variant: 'left' }"
            class="border-l border-signal-500 bg-zinc-100 px-5 py-4"
          >
            <p class="font-mono text-2xl font-semibold text-ink-950">{{ stat.value }}</p>
            <p class="mt-1 text-sm text-steel-700">{{ stat.label }}</p>
          </div>
        </div>
      </div>

      <div class="space-y-6 text-base leading-8 text-steel-700">
        <p v-reveal>
          La empresa nace con una vision clara: acompanar a la industria argentina con soluciones
          tecnicas confiables, capacidad de ejecucion y compromiso con cada etapa del servicio.
        </p>
        <p v-reveal="100">
          Con base historica en Comodoro Rivadavia y presencia en la Cuenca del Golfo San Jorge,
          Siscon fortalece su trabajo en Chubut y Santa Cruz, y expande su alcance hacia Neuquen,
          Rio Negro y Salta.
        </p>
        <p v-reveal="200">
          Su foco combina calidad, seguridad, eficiencia e innovacion para ejecutar proyectos de
          electricidad, soldadura, obras civiles, instrumentacion, automatizacion, telemetria y
          provision de equipos.
        </p>
      </div>
    </div>
    </section>

    <section class="bg-zinc-100 py-20 md:py-28">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <SectionHeader
        eyebrow="Presencia regional"
        title="Capacidad de respuesta para operaciones industriales en distintas zonas productivas."
        description="La expansion se apoya en una base patagonica consolidada y en oficinas preparadas para atender proyectos en cuencas productivas clave."
      />

      <div class="mt-12 grid gap-5 lg:grid-cols-3">
        <article
          v-for="(item, index) in regionalScope"
          :key="item"
          v-reveal="{ delay: index * 90, variant: 'scale' }"
          class="rounded-md border border-steel-500/20 bg-white p-6"
        >
          <p class="font-mono text-sm font-semibold text-signal-600">
            {{ String(index + 1).padStart(2, '0') }}
          </p>
          <h2 class="mt-5 font-display text-xl font-semibold text-ink-950">{{ item }}</h2>
        </article>
      </div>
    </div>
    </section>

    <section class="bg-ink-950 py-20 text-white md:py-28">
    <div class="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
      <SectionHeader
        eyebrow="Diferenciales"
        title="Una forma de trabajar basada en calidad, seguridad, eficiencia e innovacion."
        description="Los datos institucionales se traducen en criterios concretos para clientes industriales actuales."
        theme="dark"
      />

      <div class="grid gap-5">
        <article
          v-for="(pillar, index) in pillars"
          :key="pillar.title"
          v-reveal="{ delay: index * 90, variant: 'left' }"
          class="rounded-md border border-white/12 bg-white/5 p-6"
        >
          <p class="font-mono text-xs font-semibold uppercase text-signal-500">
            Pilar {{ String(index + 1).padStart(2, '0') }}
          </p>
          <h2 class="mt-4 font-display text-2xl font-semibold">{{ pillar.title }}</h2>
          <p class="mt-3 text-sm leading-6 text-white/68">{{ pillar.description }}</p>
        </article>
      </div>
    </div>
    </section>

    <section class="bg-white py-20 md:py-28">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <SectionHeader
        eyebrow="Proceso"
        title="Un recorrido comercial y tecnico para pasar de consulta a ejecucion."
        description="La metodologia ayuda a ordenar expectativas, responsabilidades, recursos y tiempos desde el primer contacto."
      />

      <div class="mt-12 grid gap-5 lg:grid-cols-4">
        <article
          v-for="(step, index) in process"
          :key="step[0]"
          v-reveal="{ delay: index * 90, variant: 'up' }"
          class="rounded-md border border-steel-500/20 bg-zinc-100 p-6"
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

    <FinalCta />
  </div>
</template>
