<template>
  <section class="bg-white py-20 md:py-28">
    <div class="mx-auto max-w-7xl px-5 lg:px-8">
      <div class="grid overflow-hidden rounded-md bg-zinc-100 lg:grid-cols-[1.1fr_0.9fr]">
        <div class="p-6 md:p-10">
          <p class="font-mono text-xs font-semibold uppercase text-signal-600">
            Cotizacion tecnica
          </p>
          <h2 class="mt-4 font-display text-3xl font-semibold leading-tight text-ink-950 md:text-5xl">
            Contanos que servicio necesita tu planta u obra.
          </h2>
          <p class="mt-5 max-w-2xl text-base leading-7 text-steel-700">
            El siguiente paso sera robustecer el formulario con validacion, CRM y analytics. Por ahora dejamos el flujo comercial preparado para avanzar.
          </p>
          <div class="mt-8 flex flex-col gap-3 sm:flex-row">
            <AppButton href="/contacto">Solicitar cotizacion</AppButton>
            <AppButton href="/proyectos" variant="dark">Ver proyectos</AppButton>
          </div>
        </div>

        <img
          src="/media/backgrounds/02.jpg"
          alt="Instalacion industrial para servicios tecnicos"
          class="h-full min-h-72 w-full object-cover"
          loading="lazy"
        />
      </div>
    </div>
  </section>
</template>
