import { imageVariant } from '../../lib/portfolioImages'

export const site = {
  url: 'https://sijomonps.github.io/',
  name: 'Sijomon P S',
  title: 'Sijomon P S | Freelance Full-Stack Developer in Kerala',
  description: 'Sijomon P S is a freelance full-stack developer in Thiruvalla, Kerala. Explore MarianResearch, Axess, HOMline Market and more web projects built with Next.js and React.',
  portrait: {
    url: '/avatar.jpg',
    width: 800,
    height: 800,
    alt: 'Sijomon P S, freelance full-stack developer in Thiruvalla, Kerala',
  },
  preview: {
    url: '/sijomon-portfolio.jpg',
    width: 1200,
    height: 630,
    type: 'image/jpeg',
    alt: 'Portrait of Sijomon P S, freelance full-stack developer, over the Kerala backwaters at dusk',
  },
}

export const absoluteUrl = (path: string) => new URL(path, site.url).href
export const portfolioImage = (src: string) => absoluteUrl(imageVariant(src))
