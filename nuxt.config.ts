import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-07-09',
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],
  css: ['~/assets/css/main.css'],
  devtools: { enabled: true },
  modules: [],
  runtimeConfig: {
    crmWebhookUrl: process.env.CRM_WEBHOOK_URL || '',
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://127.0.0.1:3000',
      cloudinaryCloudName: process.env.NUXT_PUBLIC_CLOUDINARY_CLOUD_NAME || '',
      cloudinaryDefaultImageQuality:
        process.env.NUXT_PUBLIC_CLOUDINARY_DEFAULT_IMAGE_QUALITY || 'auto',
      cloudinaryEnabled: process.env.NUXT_PUBLIC_CLOUDINARY_ENABLED === 'true',
      sanityProjectId: process.env.NUXT_PUBLIC_SANITY_PROJECT_ID || '',
      sanityDataset: process.env.NUXT_PUBLIC_SANITY_DATASET || 'production',
      sanityApiVersion: process.env.NUXT_PUBLIC_SANITY_API_VERSION || '2026-07-09',
      sanityUseCdn: process.env.NUXT_PUBLIC_SANITY_USE_CDN !== 'false',
      sanityEnabled: process.env.NUXT_PUBLIC_SANITY_ENABLED === 'true',
    },
  },
  routeRules: {
    '/media/**': {
      headers: {
        'cache-control': 'public, max-age=31536000, immutable',
      },
    },
    '/api/**': {
      headers: {
        'cache-control': 'no-store',
      },
    },
  },
  vite: {
    plugins: [tailwindcss()],
    // server: {
    //   allowedHosts: ['.ngrok-free.app'],
    // },
  },
  app: {
    pageTransition: {
      name: 'page',
      mode: 'out-in',
    },
    head: {
      htmlAttrs: {
        lang: 'es',
      },
      titleTemplate: '%s | Siscon Industry',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#0B1117' },
        {
          name: 'description',
          content:
            'Obras y servicios industriales con ingenieria, seguridad y capacidad operativa.',
        },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600&family=Inter:wght@400;500;600;700&family=Sora:wght@500;600;700&display=swap',
        },
        { rel: 'icon', href: '/media/logos/logo-dark.png' },
      ],
    },
  },
})
