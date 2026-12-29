import type { MetadataRoute } from 'next'
import { highlights } from './data/highlights'
import { storyPath, storyPhotos } from './data/marian'
import { projects } from './data/project'
import { absoluteUrl, portfolioImage, site } from './data/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{
    url: site.url,
    images: [
      absoluteUrl(site.preview.url),
      ...projects.map(project => portfolioImage(project.image)),
      ...highlights.map(photo => portfolioImage(photo.image)),
    ],
  }, {
    url: absoluteUrl(storyPath),
    images: storyPhotos.map(photo => portfolioImage(photo.image)),
  }]
}
