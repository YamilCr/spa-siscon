<script setup lang="ts">
import { siteSettings } from '~/data/site'

const { primaryNavigation, utilityNavigation } = useNavigation()

const currentYear = new Date().getFullYear()

const socialLinks = computed(() => [
  {
    label: 'WhatsApp',
    href: siteSettings.socialLinks.whatsapp,
    icon: 'whatsapp',
  },
  {
    label: 'Email',
    href: siteSettings.socialLinks.email,
    icon: 'email',
  },
  {
    label: 'LinkedIn',
    href: siteSettings.socialLinks.linkedin,
    icon: 'linkedin',
  },
  {
    label: 'Instagram',
    href: siteSettings.socialLinks.instagram,
    icon: 'instagram',
  },
])

const shouldOpenInNewTab = (href: string) => href.startsWith('http')
</script>

<template>
  <footer class="bg-ink-950 text-white">
    <div class="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.35fr_0.85fr_1fr] lg:px-8">
      <div>
        <img src="/media/logos/logo.png" alt="Siscon Industry" class="h-7 w-auto" />
        <p class="mt-5 max-w-md text-sm leading-6 text-white/66">
          {{ siteSettings.tagline }}. Empresa argentina con capacidad operativa para
          Oil & Gas, mineria, energia e infraestructura industrial.
        </p>
        <div class="mt-6 flex flex-wrap gap-2">
          <a
            v-for="social in socialLinks"
            :key="social.label"
            :href="social.href"
            class="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/12 text-white/72 transition hover:-translate-y-0.5 hover:border-signal-500/55 hover:bg-white/8 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-500"
            :target="shouldOpenInNewTab(social.href) ? '_blank' : undefined"
            :rel="shouldOpenInNewTab(social.href) ? 'noopener noreferrer' : undefined"
            :aria-label="social.label"
            :title="social.label"
          >
            <svg
              v-if="social.icon === 'whatsapp'"
              class="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M20.5 11.8a8.2 8.2 0 0 1-12.1 7.2l-4.1 1.1 1.1-4a8.1 8.1 0 1 1 15.1-4.3Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M9.1 8.1c.2-.5.4-.5.7-.5h.5c.2 0 .4 0 .5.4l.7 1.7c.1.3.1.5-.1.7l-.4.5c-.1.1-.2.3 0 .5.4.8 1.1 1.6 2 2.1.2.1.4.1.5-.1l.6-.7c.2-.2.4-.3.7-.2l1.6.8c.3.1.4.3.4.6 0 .7-.6 1.5-1.2 1.7-.7.3-2 .1-3.6-.8-1.8-1-3.3-2.6-4.1-4.4-.6-1.4-.3-2.1-.1-2.3Z" fill="currentColor" />
            </svg>
            <svg
              v-else-if="social.icon === 'email'"
              class="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M4.5 6.5h15v11h-15v-11Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
              <path d="m5 7 7 6 7-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <svg
              v-else-if="social.icon === 'linkedin'"
              class="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M6.8 9.8v7.1M6.8 7.2v.1M11 16.9v-7.1m0 3.1c.2-1.8 1.3-3.3 3.1-3.3 2 0 3.1 1.4 3.1 3.8v3.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M4.5 4.5h15v15h-15v-15Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
            </svg>
            <svg
              v-else
              class="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M8.5 4.5h7a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-7a4 4 0 0 1-4-4v-7a4 4 0 0 1 4-4Z" stroke="currentColor" stroke-width="1.8" />
              <path d="M15.8 8.2h.1" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
              <path d="M15.2 12a3.2 3.2 0 1 1-6.4 0 3.2 3.2 0 0 1 6.4 0Z" stroke="currentColor" stroke-width="1.8" />
            </svg>
          </a>
        </div>
      </div>

      <div>
        <h2 class="font-display text-sm font-semibold uppercase text-white/90">Navegacion</h2>
        <div class="mt-4 flex flex-col gap-3">
          <NuxtLink
            v-for="item in primaryNavigation"
            :key="item.href"
            :to="item.href"
            class="text-sm text-white/66 transition hover:text-white"
          >
            {{ item.label }}
          </NuxtLink>
          <NuxtLink
            v-for="item in utilityNavigation"
            :key="item.href"
            :to="item.href"
            class="pt-2 text-sm font-semibold text-signal-500 transition hover:text-white"
          >
            {{ item.label }}
          </NuxtLink>
        </div>
      </div>

      <div>
        <h2 class="font-display text-sm font-semibold uppercase text-white/90">Contacto</h2>
        <div class="mt-4 space-y-3 text-sm text-white/66">
          <p>{{ siteSettings.address }}</p>
          <p>{{ siteSettings.phone }}</p>
          <a
            :href="siteSettings.socialLinks.email"
            class="block transition hover:text-white"
          >
            {{ siteSettings.contactEmail }}
          </a>
        </div>
        <div class="mt-5">
          <WhatsAppIconLink show-label />
        </div>
      </div>
    </div>
    <div class="border-t border-white/10">
      <div class="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-xs text-white/50 md:flex-row md:items-center md:justify-between lg:px-8">
        <p>© {{ currentYear }} {{ siteSettings.siteName }}. Todos los derechos reservados.</p>
        <p>Ingenieria, obras, servicios y provision de equipos industriales.</p>
      </div>
    </div>
  </footer>
</template>
