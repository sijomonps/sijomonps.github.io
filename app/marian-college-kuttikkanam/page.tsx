import Link from 'next/link'
import type { Metadata } from 'next'
import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi'
import ResponsiveImage from '../components/common/ResponsiveImage'
import ThemeToggle from '../components/common/ThemeToggle'
import { college, marian, storyPath, storyPhotos } from '../data/marian'
import { recommendations } from '../data/recommendations'
import { absoluteUrl, portfolioImage, site } from '../data/site'
import styles from './story.module.css'

const title = 'Marian College Kuttikkanam MCA | Marian Research Portal'
const description = 'Sijomon P S shares his work on the Marian Research Portal, recognition from Marian College Kuttikkanam and photos from his MCA class.'
const url = absoluteUrl(storyPath)
const author = { '@type': 'Person', '@id': absoluteUrl('#person'), name: site.name, url: site.url }
const reference = recommendations.find(item => item.id === 'jobi-babu')!
const [award, ...photos] = storyPhotos

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large' } },
  openGraph: { title, description, url, type: 'article', siteName: site.name, images: [site.preview] },
  twitter: { title, description, card: 'summary', images: [site.preview] },
}

const article = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Building the Marian Research Portal at Marian College Kuttikkanam',
  mainEntityOfPage: url,
  description,
  author,
  about: [
    { '@type': 'CollegeOrUniversity', name: college },
    { '@type': 'WebApplication', '@id': absoluteUrl('#' + marian.id), name: marian.title, url: marian.liveUrl, creator: author },
  ],
  image: storyPhotos.map(photo => ({
    '@type': 'ImageObject', contentUrl: portfolioImage(photo.image), caption: photo.name,
  })),
}

export default function MarianStory() {
  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, '\\u003c') }} />
      <nav aria-label="Portfolio">
        <Link href="/#works"><FiArrowLeft aria-hidden="true" /> Sijomon P S</Link>
        <ThemeToggle />
      </nav>
      <article>
        <header className={styles.opening}>
          <div>
            <p className={styles.hand}>Marian College Kuttikkanam</p>
            <h1>Marian Research Portal</h1>
            <p>While studying for my Master of Computer Applications (MCA) at {college}, I worked with the Research Director to build a portal for the college.</p>
            <a className={styles.visit} href={marian.liveUrl} target="_blank" rel="noopener noreferrer">
              Visit MarianResearch <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <figure>
            <ResponsiveImage src={award.image} alt={award.name} sizes="(max-width: 740px) 76vw, 390px" loading="eager" fetchPriority="high" />
            <figcaption>Receiving my certificate of appreciation</figcaption>
          </figure>
        </header>
        <section className={styles.project}>
          <div>
            <h2>How the portal works</h2>
            <p>Faculty and scholars submit research papers through the portal. Reviewers can read and approve submissions, and administrators can manage the process in one place. The portal serves more than 100 faculty members and scholars.</p>
            <ul>{marian.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
          </div>
          <blockquote>
            “{reference.previewText}”
            <footer>{reference.name} · {reference.institution}</footer>
          </blockquote>
        </section>
        <section>
          <h2>My MCA years at Marian</h2>
          <p>Classmates, a best class trophy and a first-semester milestone from my 2025–2027 MCA batch.</p>
          <div className={styles.photos}>
            {photos.map(photo => (
              <figure key={photo.image}>
                <a href={portfolioImage(photo.image)} aria-label={`Open photo: ${photo.name}`}>
                  <ResponsiveImage src={photo.image} alt={photo.name} sizes="(max-width: 600px) 89vw, (max-width: 1100px) 43vw, 460px" />
                </a>
                <figcaption>{photo.name}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </article>
      <nav aria-label="More from Sijomon">
        <Link href="/#highlights"><FiArrowLeft aria-hidden="true" /> Full gallery</Link>
        <Link href="/#works">All projects <FiArrowUpRight aria-hidden="true" /></Link>
      </nav>
    </main>
  )
}
