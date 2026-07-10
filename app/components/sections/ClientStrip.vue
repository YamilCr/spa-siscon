<template>
  <section class="bg-zinc-100 py-14 md:py-16">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <div class="grid gap-8 lg:grid-cols-[0.36fr_0.64fr] lg:items-center">
        <div class="max-w-md">
          <p class="font-mono text-xs font-semibold uppercase text-signal-600">
            Experiencia
          </p>
          <h2 class="mt-3 font-display text-2xl font-semibold text-ink-950">
            Empresas que confian en nuestra capacidad operativa.
          </h2>
          <p class="mt-4 text-sm leading-6 text-steel-700">
            Experiencia junto a empresas y organizaciones industriales.
          </p>
        </div>

        <div class="client-carousel overflow-hidden py-2" aria-label="Logos de empresas">
          <div class="client-carousel-track flex w-max gap-3">
            <div
              v-for="(logo, index) in carouselLogos"
              :key="`${logo}-${index}`"
              class="card-lift-zone group h-25 w-36 shrink-0 sm:w-40"
            >
              <div class="card-lift-surface flex h-full w-full items-center justify-center rounded-md border border-steel-500/15 bg-white px-4 transition-[border-color,box-shadow,transform] duration-300 group-hover:border-signal-500/45 group-hover:shadow-lg group-hover:shadow-steel-800/10">
                <img
                  :src="logo.src"
                  :alt="logo.alt"
                  class="max-h-30 max-w-40 object-contain opacity-75 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0 sm:max-w-32"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const logos = [
  { src: '/media/clients/img1.png', alt: 'Cliente 1' },
  { src: '/media/clients/img2.png', alt: 'Cliente 2' },
  { src: '/media/clients/img3.png', alt: 'Cliente 3' },
  { src: '/media/clients/img4.png', alt: 'Cliente 4' },
  { src: '/media/clients/img5.png', alt: 'Cliente 5' },
  { src: '/media/clients/img6.png', alt: 'Cliente 6' },
  { src: '/media/clients/img7.png', alt: 'Cliente 7' },
  { src: '/media/clients/img8.png', alt: 'Cliente 8' },
  { src: '/media/clients/img9.png', alt: 'Cliente 9' },
  { src: '/media/clients/img10.png', alt: 'Cliente 10' },
  { src: '/media/clients/img11.png', alt: 'Cliente 11' },
]

const carouselLogos = [...logos, ...logos]
</script>
