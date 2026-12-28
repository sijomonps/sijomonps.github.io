import type { Metadata } from 'next'
import { projects } from './data/project'
import { absoluteUrl, portfolioImage, site } from './data/site'
import ImageCache from './components/common/ImageCache'
import Recommendations from './components/sections/Recommendations'
import PortfolioAnalytics from './components/common/PortfolioAnalytics'
import Hero from "./components/sections/Hero"
import About from "./components/sections/About"
import CourseTimeline from "./components/education/CourseTimeline"
import Navbar from "./components/common/Navbar"
import MySkills from './components/sections/MySkills'
import Experience from './components/sections/Experience'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'
import FixedSocialRail from './components/common/FixedSocialRail'

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const person = { "@id": absoluteUrl("#person") }
const website = { "@id": absoluteUrl("#website") }
const portrait = { "@id": absoluteUrl("#portrait") }
const portraitUrl = absoluteUrl(site.portrait.url)
const previewUrl = absoluteUrl(site.preview.url)
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ImageObject",
      ...portrait,
      url: portraitUrl,
      contentUrl: portraitUrl,
      width: site.portrait.width,
      height: site.portrait.height,
      caption: site.portrait.alt,
    },
    {
      "@type": "ImageObject",
      "@id": absoluteUrl("#preview"),
      url: previewUrl,
      contentUrl: previewUrl,
      width: site.preview.width,
      height: site.preview.height,
      caption: site.preview.alt,
    },
    {
      "@type": "Person",
      ...person,
      name: site.name,
      alternateName: ["Sijomon PS", "Sijomon", "sijomonps"],
      jobTitle: "Freelance Full-Stack Developer",
      description:
        "Full-Stack Developer from Thiruvalla, Kerala, India specializing in web applications, cloud technologies, and DevOps.",
      url: site.url,
      image: portrait,
      telephone: "+916235719647",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Thiruvalla",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
      sameAs: [
        "https://github.com/sijomonps",
        "https://www.linkedin.com/in/sijomonps/",
        "https://www.instagram.com/zeejo.ae/",
      ],
      knowsAbout: [
        "Full-Stack Development",
        "Web Development",
        "Next.js",
        "React",
        "TypeScript",
        "JavaScript",
        "Python",
        "Django",
        "Node.js",
        "Docker",
        "DevOps",
        "Cloud Computing",
      ],
    },
    {
      "@type": "WebSite",
      ...website,
      url: site.url,
      name: site.name,
      alternateName: ["Sijomon PS", "Sijomon P S Portfolio"],
      publisher: person,
      inLanguage: "en-IN",
    },
    {
      "@type": "ProfilePage",
      "@id": absoluteUrl("#webpage"),
      url: site.url,
      name: site.title,
      description: site.description,
      isPartOf: website,
      mainEntity: person,
      primaryImageOfPage: portrait,
      inLanguage: "en-IN",
      hasPart: projects.map(project => ({
        "@type": "CreativeWork",
        "@id": absoluteUrl('#' + project.id),
        name: project.title,
        description: project.description,
        creator: person,
        url: project.liveUrl,
        image: portfolioImage(project.image),
        keywords: project.technologies,
        ...(project.githubUrl && { sameAs: project.githubUrl }),
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <ImageCache />
      <PortfolioAnalytics />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Recommendations />
        <MySkills />

        <CourseTimeline />
        <Contact />
      </main>
      <FixedSocialRail />
    </>
  )
}
