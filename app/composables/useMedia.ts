import type { MediaAsset } from '~/types/media'

export const useMedia = () => {
  const config = useRuntimeConfig()

  const isCloudinaryReady = computed(
    () =>
      Boolean(config.public.cloudinaryEnabled) &&
      Boolean(config.public.cloudinaryCloudName),
  )

  const buildTransform = (asset: MediaAsset, width?: number) => {
    const transform = asset.transformations || {}
    const parts = [
      `f_${transform.format || 'auto'}`,
      `q_${transform.quality || config.public.cloudinaryDefaultImageQuality || 'auto'}`,
    ]

    if (width || transform.width) {
      parts.push(`w_${width || transform.width}`)
    }

    if (transform.height) {
      parts.push(`h_${transform.height}`)
    }

    if (transform.crop) {
      parts.push(`c_${transform.crop}`)
    }

    if (transform.gravity) {
      parts.push(`g_${transform.gravity}`)
    }

    return parts.join(',')
  }

  const buildCloudinaryUrl = (asset: MediaAsset, width?: number) => {
    if (!asset.cloudinaryId || !isCloudinaryReady.value) {
      return asset.src
    }

    const cloudName = config.public.cloudinaryCloudName
    const resourceType = asset.resourceType || asset.type
    const transform = buildTransform(asset, width)

    return `https://res.cloudinary.com/${cloudName}/${resourceType}/upload/${transform}/${asset.cloudinaryId}`
  }

  const resolveSrc = (asset: MediaAsset, width?: number) => {
    if (asset.provider === 'cloudinary') {
      return buildCloudinaryUrl(asset, width)
    }

    return asset.src
  }

  const resolveSrcset = (asset: MediaAsset, widths = [480, 768, 1024, 1440]) => {
    if (asset.provider !== 'cloudinary' || !asset.cloudinaryId || !isCloudinaryReady.value) {
      return undefined
    }

    return widths.map((width) => `${buildCloudinaryUrl(asset, width)} ${width}w`).join(', ')
  }

  const resolvePoster = (asset: MediaAsset) => {
    if (
      asset.provider === 'cloudinary' &&
      asset.cloudinaryPosterId &&
      isCloudinaryReady.value
    ) {
      return buildCloudinaryUrl({
        ...asset,
        type: 'image',
        resourceType: 'image',
        cloudinaryId: asset.cloudinaryPosterId,
        src: asset.poster || asset.src,
      })
    }

    return asset.poster
  }

  return {
    isCloudinaryReady,
    resolvePoster,
    resolveSrc,
    resolveSrcset,
  }
}
