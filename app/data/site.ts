import { imageVariant } from '../../lib/portfolioImages'

export const site = {
  url: 'https://sijomonps.github.io/',
  name: 'Sijomon P S',
  title: 'Sijomon P S | Website Designer & Developer in Kerala',
  description: 'Sijomon P S is a website designer and developer in Thiruvalla, Kerala, building fast websites and web apps for businesses, institutes, and creators.',
  preview: {
    url: '/sijomon-ps.jpg',
    width: 960,
    height: 1280,
    type: 'image/jpeg',
    alt: 'Sijomon P S, website designer and developer in Thiruvalla, Kerala',
  },
}

export const absoluteUrl = (path: string) => new URL(path, site.url).href
export const portfolioImage = (src: string) => absoluteUrl(imageVariant(src))
