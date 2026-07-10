<script setup lang="ts">
import type { ContactResponse, ContactSubmission } from '~/types/contact'
import { services } from '~/data/services'
import { contactSubmissionSchema } from '~/utils/contactSchema'

const initialForm: ContactSubmission = {
  name: '',
  company: '',
  email: '',
  phone: '',
  serviceType: '',
  location: '',
  timeline: '',
  message: '',
  website: '',
}

const form = reactive<ContactSubmission>({ ...initialForm })
const isSubmitting = ref(false)
const successMessage = ref('')
const errorMessage = ref('')
const fieldErrors = ref<ContactResponse['fieldErrors']>({})

const route = useRoute()
const serviceOptions = services.map((service) => ({
  label: service.title,
  value: service.title,
  slug: service.slug,
}))

const timelineOptions = [
  'Urgente: necesito respuesta esta semana',
  'Alta: dentro de 30 dias',
  'Media: 1 a 3 meses',
  'Planificacion: mas de 3 meses',
  'A definir con asesor tecnico',
]

type ContactField = keyof Omit<ContactSubmission, 'website'>

const fieldClass = (field: ContactField, multiline = false) => [
  'mt-2 w-full rounded-md border bg-white outline-none transition-[border-color,box-shadow,transform] duration-200 focus:-translate-y-0.5 focus:border-signal-500 focus:shadow-[0_0_0_4px_rgba(255,102,0,.12)]',
  multiline ? 'min-h-32 p-3' : 'h-12 px-3',
  fieldErrors.value?.[field]?.length
    ? 'border-danger-500/70 shadow-[0_0_0_4px_rgba(217,74,56,.10)]'
    : 'border-steel-500/25',
]

const hydrateServiceFromQuery = () => {
  const queryService = String(route.query.servicio || '')
  const matchedService = serviceOptions.find(
    (service) => service.slug === queryService || service.value === queryService,
  )

  if (matchedService) {
    form.serviceType = matchedService.value
  }
}

onMounted(hydrateServiceFromQuery)

watch(
  () => route.query.servicio,
  () => hydrateServiceFromQuery(),
)

const trackContactEvent = (submissionId: string) => {
  if (import.meta.client) {
    window.dispatchEvent(
      new CustomEvent('siscon:lead-submitted', {
        detail: {
          submissionId,
          serviceType: form.serviceType,
        },
      }),
    )
  }
}

const resetFeedback = () => {
  successMessage.value = ''
  errorMessage.value = ''
  fieldErrors.value = {}
}

const submitForm = async () => {
  resetFeedback()

  const parsed = contactSubmissionSchema.safeParse(form)

  if (!parsed.success) {
    fieldErrors.value = parsed.error.flatten().fieldErrors
    errorMessage.value = 'Revisa los campos marcados.'
    return
  }

  isSubmitting.value = true

  try {
    const response = await $fetch<ContactResponse>('/api/contact', {
      method: 'POST',
      body: parsed.data,
    })

    if (!response.ok) {
      fieldErrors.value = response.fieldErrors || {}
      errorMessage.value = response.message
      return
    }

    successMessage.value = response.message
    trackContactEvent(response.submissionId || '')
    Object.assign(form, initialForm)
  } catch {
    errorMessage.value = 'No pudimos enviar la consulta. Intentalo nuevamente.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <form
    class="rounded-md border border-steel-500/20 bg-white p-6"
    novalidate
    @submit.prevent="submitForm"
  >
    <div class="mb-6 border-b border-steel-500/15 pb-5">
      <p class="font-mono text-xs font-semibold uppercase text-signal-600">
        Solicitud de cotizacion
      </p>
      <h2 class="mt-2 font-display text-2xl font-semibold text-ink-950">
        Datos para evaluar alcance, ubicacion y prioridad.
      </h2>
      <p class="mt-2 text-sm leading-6 text-steel-700">
        Cuanto mas preciso sea el contexto, mas rapido podemos orientar la respuesta tecnica.
      </p>
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <label class="block">
        <span class="text-sm font-semibold text-steel-800">Nombre y apellido</span>
        <input
          id="contact-name"
          v-model="form.name"
          name="name"
          :class="fieldClass('name')"
          :aria-invalid="Boolean(fieldErrors?.name)"
          autocomplete="name"
        />
        <span v-if="fieldErrors?.name?.[0]" class="form-feedback mt-1 block text-sm text-danger-500">
          {{ fieldErrors.name[0] }}
        </span>
      </label>

      <label class="block">
        <span class="text-sm font-semibold text-steel-800">Empresa</span>
        <input
          id="contact-company"
          v-model="form.company"
          name="company"
          :class="fieldClass('company')"
          :aria-invalid="Boolean(fieldErrors?.company)"
          autocomplete="organization"
        />
        <span v-if="fieldErrors?.company?.[0]" class="form-feedback mt-1 block text-sm text-danger-500">
          {{ fieldErrors.company[0] }}
        </span>
      </label>

      <label class="block">
        <span class="text-sm font-semibold text-steel-800">Email corporativo</span>
        <input
          id="contact-email"
          v-model="form.email"
          name="email"
          :class="fieldClass('email')"
          type="email"
          :aria-invalid="Boolean(fieldErrors?.email)"
          autocomplete="email"
        />
        <span v-if="fieldErrors?.email?.[0]" class="form-feedback mt-1 block text-sm text-danger-500">
          {{ fieldErrors.email[0] }}
        </span>
      </label>

      <label class="block">
        <span class="text-sm font-semibold text-steel-800">Telefono / WhatsApp</span>
        <input
          id="contact-phone"
          v-model="form.phone"
          name="phone"
          :class="fieldClass('phone')"
          :aria-invalid="Boolean(fieldErrors?.phone)"
          autocomplete="tel"
        />
        <span v-if="fieldErrors?.phone?.[0]" class="form-feedback mt-1 block text-sm text-danger-500">
          {{ fieldErrors.phone[0] }}
        </span>
      </label>

      <label class="block">
        <span class="text-sm font-semibold text-steel-800">Tipo de servicio requerido</span>
        <select
          id="contact-service-type"
          v-model="form.serviceType"
          name="serviceType"
          :class="fieldClass('serviceType')"
          :aria-invalid="Boolean(fieldErrors?.serviceType)"
        >
          <option value="">Seleccionar</option>
          <option v-for="option in serviceOptions" :key="option.slug" :value="option.value">
            {{ option.label }}
          </option>
        </select>
        <span v-if="fieldErrors?.serviceType?.[0]" class="form-feedback mt-1 block text-sm text-danger-500">
          {{ fieldErrors.serviceType[0] }}
        </span>
      </label>

      <label class="block">
        <span class="text-sm font-semibold text-steel-800">Urgencia</span>
        <select
          id="contact-timeline"
          v-model="form.timeline"
          name="timeline"
          :class="fieldClass('timeline')"
          :aria-invalid="Boolean(fieldErrors?.timeline)"
        >
          <option value="">Seleccionar</option>
          <option v-for="option in timelineOptions" :key="option" :value="option">
            {{ option }}
          </option>
        </select>
        <span v-if="fieldErrors?.timeline?.[0]" class="form-feedback mt-1 block text-sm text-danger-500">
          {{ fieldErrors.timeline[0] }}
        </span>
      </label>
    </div>

    <label class="mt-4 block">
      <span class="text-sm font-semibold text-steel-800">Ubicacion de la obra o planta</span>
      <input
        id="contact-location"
        v-model="form.location"
        name="location"
        :class="fieldClass('location')"
        :aria-invalid="Boolean(fieldErrors?.location)"
      />
      <span v-if="fieldErrors?.location?.[0]" class="form-feedback mt-1 block text-sm text-danger-500">
        {{ fieldErrors.location[0] }}
      </span>
    </label>

    <label class="mt-4 block">
      <span class="text-sm font-semibold text-steel-800">Mensaje / alcance preliminar</span>
      <textarea
        id="contact-message"
        v-model="form.message"
        name="message"
        :class="fieldClass('message', true)"
        :aria-invalid="Boolean(fieldErrors?.message)"
      />
      <span v-if="fieldErrors?.message?.[0]" class="form-feedback mt-1 block text-sm text-danger-500">
        {{ fieldErrors.message[0] }}
      </span>
    </label>

    <!-- <div class="mt-4 rounded-md border border-dashed border-steel-500/30 bg-zinc-100 p-4">
      <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p class="text-sm font-semibold text-steel-800">Adjuntar archivo o plano</p>
          <p class="mt-1 text-sm leading-6 text-steel-700">
            Preparado para una proxima etapa: planos, fotos, pliegos o documentacion tecnica.
          </p>
        </div>
        <label class="inline-flex min-h-11 cursor-not-allowed items-center justify-center rounded-md border border-steel-500/25 px-4 text-sm font-bold text-steel-500">
          Proximamente
          <input class="hidden" type="file" disabled />
        </label>
      </div>
    </div> -->

    <label class="hidden" aria-hidden="true">
      Website
      <input v-model="form.website" tabindex="-1" autocomplete="off" />
    </label>

    <div class="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
      <AppButton :disabled="isSubmitting">
        <span
          v-if="isSubmitting"
          class="h-4 w-4 animate-spin rounded-full border-2 border-ink-950/25 border-t-ink-950"
          aria-hidden="true"
        />
        {{ isSubmitting ? 'Enviando solicitud' : 'Solicitar cotizacion' }}
      </AppButton>
      <p
        v-if="successMessage"
        class="form-feedback text-sm font-semibold text-success-500"
        role="status"
      >
        {{ successMessage }}
      </p>
      <p v-if="errorMessage" class="form-feedback text-sm font-semibold text-danger-500" role="alert">
        {{ errorMessage }}
      </p>
    </div>
  </form>
</template>
