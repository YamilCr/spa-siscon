<script setup lang="ts">
import type { MediaAsset } from '~/types/media'

defineProps<{
  asset: MediaAsset
  imgClass?: string
  loading?: 'lazy' | 'eager'
  sizes?: string
}>()

const { resolveSrc, resolveSrcset } = useMedia()
</script>

<template>
  <img
    :src="resolveSrc(asset)"
    :srcset="resolveSrcset(asset)"
    :sizes="sizes || '(min-width: 1024px) 33vw, 100vw'"
    :alt="asset.alt"
    :width="asset.width"
    :height="asset.height"
    :loading="loading || 'lazy'"
    decoding="async"
    :class="imgClass"
  />
</template>
