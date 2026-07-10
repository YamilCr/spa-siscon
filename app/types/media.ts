export type MediaProvider = 'local' | 'cloudinary'

export type MediaType = 'image' | 'video'

export type CloudinaryResourceType = 'image' | 'video'

export interface CloudinaryTransform {
  width?: number
  height?: number
  crop?: 'fill' | 'fit' | 'limit' | 'scale'
  gravity?: 'auto' | 'center' | 'face'
  quality?: 'auto' | number
  format?: 'auto' | 'avif' | 'webp' | 'jpg' | 'png' | 'mp4' | 'webm'
}

export interface MediaAttribution {
  author?: string
  source?: string
  license?: string
}

export interface MediaAsset {
  id: string
  provider: MediaProvider
  type: MediaType
  src: string
  alt: string
  width?: number
  height?: number
  poster?: string
  cloudinaryId?: string
  cloudinaryPosterId?: string
  resourceType?: CloudinaryResourceType
  transformations?: CloudinaryTransform
  attribution?: MediaAttribution
}
