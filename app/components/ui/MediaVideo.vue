<script setup lang="ts">
import type { MediaAsset } from '~/types/media'

const props = defineProps<{
  asset: MediaAsset
  videoClass?: string
  preload?: 'none' | 'metadata' | 'auto'
}>()

const { resolvePoster, resolveSrc } = useMedia()

const resolvedSrc = computed(() => resolveSrc(props.asset))
const sourceType = computed(() => {
  if (resolvedSrc.value.endsWith('.webm')) {
    return 'video/webm'
  }

  if (resolvedSrc.value.endsWith('.mp4')) {
    return 'video/mp4'
  }

  return undefined
})
</script>

<template>
  <video
    :class="props.videoClass"
    :poster="resolvePoster(props.asset)"
    autoplay
    muted
    loop
    playsinline
    :preload="props.preload || 'metadata'"
    aria-hidden="true"
  >
    <source :src="resolvedSrc" :type="sourceType" />
  </video>
</template>
