import type { Metadata } from 'next'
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
import SectionJumpToggle from './components/common/SectionJumpToggle'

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

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://sijomonps.github.io/#person",
      name: "Sijomon P S",
      alternateName: ["Sijomon PS", "Sijomon"],
      jobTitle: "Full-Stack Developer",
      description:
        "Full-Stack Developer from Thiruvalla, Kerala, India specializing in web applications, cloud technologies, and DevOps.",
      url: "https://sijomonps.github.io",
      image: "https://sijomonps.github.io/optimized/avatar.jpg.social.webp",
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
      "@id": "https://sijomonps.github.io/#website",
      url: "https://sijomonps.github.io",
      name: "Sijomon P S Portfolio",
      description:
        "Official portfolio of Sijomon P S, Full-Stack Developer in Thiruvalla, Kerala.",
      publisher: {
        "@id": "https://sijomonps.github.io/#person",
      },
      inLanguage: "en-US",
    },
    {
      "@type": "ProfilePage",
      "@id": "https://sijomonps.github.io/#webpage",
      url: "https://sijomonps.github.io",
      name: "Sijomon P S — Full-Stack Developer in Kerala",
      isPartOf: {
        "@id": "https://sijomonps.github.io/#website",
      },
      about: {
        "@id": "https://sijomonps.github.io/#person",
      },
      mainEntity: {
        "@id": "https://sijomonps.github.io/#person",
      },
      inLanguage: "en-US",
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PortfolioAnalytics />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Projects />
        <About />
        <Experience />
        <MySkills />

        <section id="education" className="min-h-screen w-full flex items-center justify-center px-6 py-20 sm:px-12 scroll-mt-16 sm:scroll-mt-20">
          <div className="w-full max-w-5xl">
            <h2 className="font-display text-5xl sm:text-7xl md:text-8xl tracking-wider uppercase font-bold mb-12 text-center">EDUCATION</h2>
            <CourseTimeline />
          </div>
        </section>

        <Contact />
      </main>
      <FixedSocialRail />
      <SectionJumpToggle />
    </>
  )
}
