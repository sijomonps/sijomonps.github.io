'use client'

import { useRef, useState, type CSSProperties } from 'react'
import localFont from 'next/font/local'
import { useInView } from 'framer-motion'
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6'
import { FiArrowDown, FiArrowUpRight, FiMail, FiPause, FiPlay } from 'react-icons/fi'
import EmailButton from '../common/EmailButton'
import BackwaterImage from '../common/BackwaterImage'
import NightSky from './NightSky'
import HeroAvatar from './HeroAvatar'
import styles from './Hero.module.css'

// A hero-only Fraunces subset with a four-point star drawn into the i.
const wordmark = localFont({
  src: '../../fonts/SijoBackwaters.woff2',
  weight: '700',
  style: 'italic',
  fallback: ['Georgia', 'serif'],
  adjustFontFallback: false,
})

const stars = [
  [27, 19], [20, 23], [88, 42], [57, 13], [69, 21], [6, 49],
  [96, 31], [41, 16], [7, 37], [60, 16], [10, 16], [92, 19],
]

// Each letter has its own launch point, rotation and arrival order.
const nameEntrance = [
  ['S', -42, -14, -32, 3],
  ['i', -23, 54, 24, 0],
  ['j', -18, -48, -16, 5],
  ['o', -4, 46, 50, 2],
  ['m', 0, -55, -10, 1],
  ['o', 19, 55, -46, 4],
  ['n', 36, -33, 25, 6],
  ['P', 35, 43, 32, 7],
  ['S', 52, -7, -28, 8],
] as const

// Keep the sky identical across server render and hydration.
function Backwaters({ paused }: { paused: boolean }) {
  return (
    <div className={styles.scene} aria-hidden="true">
      <BackwaterImage className={styles.landscape} hero />
      <div className={styles.sky}>
        <svg className={styles.moon} viewBox="0 0 60 60">
          <path fill="currentColor" d="M44 4a26 26 0 1 0 12 37A25 25 0 0 1 44 4Z" />
        </svg>
        <svg className={styles.sun} viewBox="-56 -56 112 112">
          <circle r="32" fill="#ffca54" stroke="#fff2ad" strokeWidth="3" />
          <g stroke="#f2a135" strokeWidth="3" strokeLinecap="round">
            {Array.from({ length: 16 }, (_, i) => (
              <path key={i} transform={`rotate(${i * 22.5})`} d={i % 2 ? 'M0 -41v-5' : 'M0 -41v-12'} />
            ))}
          </g>
        </svg>
        {stars.map(([left, top], i) => (
          <i key={left} className={styles.star} style={{ left: left + '%', top: top + '%', animationDelay: -i * 1.3 + 's' }} />
        ))}
        <span className={styles.shootingStar} />
        <span className={styles.shootingStar} />
      </div>
      <NightSky paused={paused} />
      <div className={styles.flock}>
        {[0, 1, 2, 3, 4].map(i => (
          <svg key={i} viewBox="0 0 28 12">
            <path d="M0 1Q9 1 14 7Q19 1 28 1Q19 4 14 11Q9 4 0 1" />
          </svg>
        ))}
      </div>
      <div className={styles.water}>
        {Array.from({ length: 16 }, (_, i) => (
          <i key={i} style={{
            top: i * 6 + '%',
            left: (42 + Math.sin(i * 3.8) * (6 + i)).toFixed(2) + '%',
            width: 6 + i % 5 * 3 + '%',
            animationDelay: -i * 0.71 + 's',
          }} />
        ))}
      </div>
      <div className={styles.fireflies}>
        {Array.from({ length: 18 }, (_, i) => (
          <i key={i} style={{
            left: (i % 2 === 0 ? 3 : 75) + (i * 13 % 23) + '%',
            bottom: 2 + (i * 7 % 24) + '%',
            animationDuration: 6 + i % 5 + 's',
            animationDelay: -i * 2.3 + 's',
          }} />
        ))}
      </div>
    </div>
  )
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef)
  const [paused, setPaused] = useState(false)

  return (
    <section id="home" ref={sectionRef} className={styles.hero} data-paused={paused || !isInView}>
      <Backwaters paused={paused || !isInView} />
      <div className={styles.intro}>
        <p className={styles.greeting}>Hey, I’m</p>
        <h1 className={`${styles.name} ${wordmark.className}`} aria-label="Sijomon P S">
          <svg className={styles.orbit} aria-hidden="true" viewBox="0 0 1000 240" preserveAspectRatio="none">
            <defs>
              <path id="name-orbit" pathLength="100" d="M210 66 C-95 123 -19 232 465 197 S1127 37 838 24 Q739 18 652 37" />
            </defs>
            <use href="#name-orbit" />
            <use href="#name-orbit" />
            <g>
              <circle r="4" fill="#fff9dc" />
              <path d="M0 -19 Q2 -2 17 0 Q2 2 0 19 Q-2 2 -17 0 Q-2 -2 0 -19" fill="#ffe8ad" />
            </g>
          </svg>
          {nameEntrance.map(([letter, x, y, angle, order], index) => (
            <span key={index} aria-hidden="true" style={{
              '--from-x': x + 'vw',
              '--from-y': y + 'svh',
              '--angle': angle + 'deg',
              '--delay': 90 + order * 52 + 'ms',
              '--gleam-delay': 1210 + index * 54 + 'ms',
            } as CSSProperties}>
              <b>{index > 6 && '\u00a0'}{letter}</b>
            </span>
          ))}
        </h1>
        <p className={styles.role}>Website designer &amp; developer <br className={styles.break} />based in Kerala, India.</p>
        <div className={styles.actions}>
          <a className={styles.primary} href="#works">View my work <FiArrowDown aria-hidden="true" /></a>
          <a className={styles.secondary} href="/Resume.pdf" target="_blank" rel="noopener noreferrer">
            Résumé <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className={styles.corner}>
        <nav className={styles.socials} aria-label="Contact and social profiles">
          <a href="https://github.com/sijomonps" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/sijomonps/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
          <EmailButton aria-label="Email Sijomon"><FiMail /></EmailButton>
          <a href="https://wa.me/916235719647" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
        </nav>
        <button type="button" className={styles.motion} onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Resume decorative animation' : 'Pause decorative animation'}>
          {paused ? <FiPlay /> : <FiPause />}
        </button>
      </div>
      <HeroAvatar />
    </section>
  )
}
