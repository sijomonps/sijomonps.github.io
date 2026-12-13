'use client'

import Image from "next/image"
import { useReducedMotion } from "framer-motion"
import type { CSSProperties } from "react"
import FloatingElements from "../common/FloatingElements"
import EmailButton from "../common/EmailButton"
import HeroAvatar from "./HeroAvatar"
import styles from "./Hero.module.css"

const nameWords = ["SIJOMON", "P", "S"]
const nameWordOffsets = [0, 7, 8]

export default function Hero() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ""
  const assetPath = (path: string) => `${basePath}${path}`
  const resumeUrl = "/Resume.pdf"
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="home"
      className="relative w-full min-h-screen overflow-hidden flex flex-col justify-between px-4 pt-16 pb-4 sm:px-12 sm:pt-24 sm:pb-8 bg-background"
    >
      <div aria-hidden="true" className={`${styles.backdrop} absolute inset-0 overflow-hidden pointer-events-none select-none z-0`}>
        <div className={`${styles.poster} hero-poster`} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/70 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.65)_100%)]" />
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-background to-transparent" />
        <div className="absolute inset-0 hero-grid-overlay pointer-events-none" />
      </div>

      {!shouldReduceMotion && (
        <div className="pointer-events-none absolute inset-0 motion-reduce:hidden">
          <FloatingElements />
        </div>
      )}

      <div className="relative z-10 mx-auto my-auto flex flex-col items-center justify-center text-center px-2 sm:px-4">
        <p className={`${styles.location} font-sans text-[10px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.3em] text-foreground/70 font-semibold mb-1 sm:mb-2`}>
          Thiruvalla, Kerala, India
        </p>
        <h1
          aria-label="Sijomon P S"
          className={`${styles.wordmark} font-display text-5xl xs:text-6xl sm:text-8xl md:text-9xl lg:text-[7rem] tracking-wider uppercase font-bold text-foreground leading-none drop-shadow-2xl`}
        >
          <span aria-hidden="true" className="inline-flex flex-wrap justify-center gap-x-[0.25em]">
            {nameWords.map((word, wordIndex) => (
              <span key={word} className={styles.nameWord}>
                {Array.from(word, (letter, letterIndex) => (
                  <span
                    key={letterIndex}
                    className={styles.letterMask}
                    style={{ "--letter-order": nameWordOffsets[wordIndex] + letterIndex } as CSSProperties}
                  >
                    <span className={styles.letter}>{letter}</span>
                  </span>
                ))}
              </span>
            ))}
          </span>
        </h1>
        <p className={`${styles.role} font-sans text-[10px] xs:text-xs sm:text-sm uppercase tracking-[0.18em] sm:tracking-[0.25em] text-foreground/80 font-medium mt-1 sm:mt-3`}>
          Full-Stack Developer | Freelancer | Web • Cloud • DevOps
        </p>
      </div>

      <div className={`${styles.dock} relative z-10 w-full max-w-4xl mx-auto pb-[max(0.5rem,env(safe-area-inset-bottom))]`}>
        <HeroAvatar />
        <div className={`${styles.contentBar} rounded-xl sm:rounded-2xl border border-white/10 bg-transparent p-3.5 sm:p-6 shadow-2xl space-y-3 sm:space-y-4`}>
          <p className="text-center mx-auto font-sans text-xs sm:text-sm md:text-base leading-relaxed text-foreground/85 font-normal max-w-3xl">
            Building modern web applications for freelance clients—from code to cloud.
          </p>

          <div className={`${styles.dockLinks} flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10`}>
            {/* Social & Action Links */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-3">
              <a
                className="
                  font-sans text-[11px] sm:text-xs tracking-wider uppercase font-medium
                  rounded-full border border-white/20 bg-white/10
                  transition-all flex items-center justify-center
                  hover:bg-white/20 text-foreground
                  h-8 sm:h-9 px-3 sm:px-4
                "
                href="https://github.com/sijomonps"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  className="invert dark:invert-0 mr-1.5 sm:mr-2"
                  src={assetPath("/github.svg")}
                  alt="GitHub"
                  width={14}
                  height={14}
                />
                GitHub
              </a>

              <a
                className="
                  font-sans text-[11px] sm:text-xs tracking-wider uppercase font-medium
                  rounded-full border border-white/20 bg-white/10
                  transition-all flex items-center justify-center
                  hover:bg-white/20 text-foreground
                  h-8 sm:h-9 px-3 sm:px-4
                "
                href="https://www.linkedin.com/in/sijomonps/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  className="dark:invert mr-1.5 sm:mr-2"
                  src={assetPath("/linkedin.svg")}
                  alt="LinkedIn"
                  width={14}
                  height={14}
                />
                LinkedIn
              </a>

              <EmailButton
                className="
                  font-sans text-[11px] sm:text-xs tracking-wider uppercase font-medium
                  rounded-full border border-white/20 bg-white/10
                  transition-all flex items-center justify-center
                  hover:bg-white/20 text-foreground
                  h-8 sm:h-9 px-3 sm:px-4
                "
              >
                <Image
                  className="dark:invert mr-1.5 sm:mr-2"
                  src={assetPath("/mail.svg")}
                  alt="Email"
                  width={14}
                  height={14}
                />
                Email
              </EmailButton>

              <a
                className="
                  font-sans text-[11px] sm:text-xs tracking-wider uppercase font-medium
                  rounded-full border border-white/20 bg-white/10
                  transition-all flex items-center justify-center
                  hover:bg-white/20 text-foreground
                  h-8 sm:h-9 px-3 sm:px-4
                "
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  className="dark:invert mr-1.5 sm:mr-2"
                  src={assetPath("/resume.svg")}
                  alt="Resume"
                  width={14}
                  height={14}
                />
                Resume
              </a>
            </div>

            {/* Secondary Meta Information */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 text-[10px] sm:text-xs font-sans text-foreground/60">
              <a className="hover:text-foreground transition-colors" href="tel:+916235719647">
                +91 62357 19647
              </a>
              <a className="hover:text-foreground transition-colors" href="#contact">Let&apos;s connect</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
