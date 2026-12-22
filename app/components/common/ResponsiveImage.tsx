import type { ComponentPropsWithoutRef } from 'react'
import { imageAsset, imageSet, imageVariant } from '../../../lib/portfolioImages'

type Props = Omit<ComponentPropsWithoutRef<'img'>, 'srcSet'> & {
  src: string
  alt: string
  sizes: string
}

export default function ResponsiveImage({ alt, src, sizes, loading = 'lazy', ...props }: Props) {
  const { width, height, widths } = imageAsset(src)
  const fallback = widths.find(w => w >= 480)
  // Static export has no Next image server. The browser selects one prebuilt file.
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img width={width} height={height} {...props} alt={alt} loading={loading} decoding="async"
      sizes={loading === 'lazy' ? 'auto, ' + sizes : sizes}
      srcSet={imageSet(src)} src={imageVariant(src, fallback)} />
  )
}
