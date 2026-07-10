<template>
  <div class="min-h-screen bg-white text-ink-950">
    <AppHeader />
    <main>
      <slot />
    </main>
    <AppFooter />
    <SiteSearch />
    <BackToTopButton />
  </div>
</template>
