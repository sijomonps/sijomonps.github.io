import type { MetadataRoute } from 'next'
import { projects } from './data/project'
import { absoluteUrl, portfolioImage, site } from './data/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{
    url: site.url,
    images: [
      absoluteUrl(site.portrait.url),
      absoluteUrl(site.preview.url),
      ...projects.map(project => portfolioImage(project.image)),
    ],
  }]
}
