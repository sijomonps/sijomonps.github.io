'use client'

import { useLightTheme } from './ThemeToggle'
import { imageSet } from '../../../lib/portfolioImages'
import ResponsiveImage from './ResponsiveImage'

export default function BackwaterImage({ className, hero = false }: { className: string; hero?: boolean }) {
  const scene = useLightTheme() ? 'daybreak' : 'backwaters'
  const landscape = `/hero/${scene}.webp`
  const portrait = `/hero/${scene}-portrait.webp`
  const media = hero ? '(max-aspect-ratio: 4/5)' : '(max-width: 700px)'
  return (
    <picture key={scene} data-scene={scene}>
      <source media={media} type="image/avif" srcSet={imageSet(portrait, 'avif')} sizes="100vw" />
      <source media={media} srcSet={imageSet(portrait)} sizes="100vw" />
      <source type="image/avif" srcSet={imageSet(landscape, 'avif')} sizes="100vw" />
      <ResponsiveImage className={className} src={landscape} sizes="100vw" alt=""
        loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : 'low'} />
    </picture>
  )
}
