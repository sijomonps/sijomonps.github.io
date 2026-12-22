import manifest from './images.generated.json'

type Asset = { base: string; widths: number[]; width: number; height: number }
const images: Record<string, Asset> = manifest

export function imageAsset(src: string) {
  const asset = images[src]
  if (!asset) throw new Error(`No image variants for ${src}. Run the image preparation script.`)
  return asset
}

export function imageVariant(src: string, width?: number, format = 'webp') {
  const { base, widths } = imageAsset(src)
  return `/optimized/images/${base}-${width ?? widths[widths.length - 1]}.${format}`
}

export function imageSet(src: string, format = 'webp') {
  return imageAsset(src).widths.map(w => `${imageVariant(src, w, format)} ${w}w`).join(', ')
}

export function sprite(src: string, displayWidth?: number) {
  const { widths } = imageAsset(src)
  const small = widths.find(w => w >= (displayWidth ?? widths[0])) ?? widths[widths.length - 1]
  const large = widths.find(w => w >= small * 2) ?? widths[widths.length - 1]
  return `image-set(url("${imageVariant(src, small)}") 1x, url("${imageVariant(src, large)}") 2x)`
}
