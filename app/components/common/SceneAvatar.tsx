'use client'

import { useRef, type CSSProperties } from 'react'
import { useInView } from 'framer-motion'
import { sprite } from '../../../lib/portfolioImages'
import styles from './SceneAvatar.module.css'

const accents = {
  works: 'M6 89l9 4M13 81l6 7M83 91l9-6M85 96l12-2',
  about: 'M77 14q7-8 10-6t-5 12q16-10 9 1l-5 6',
  gallery: 'M43 12l2 18 16 3-16 2-2 18-2-18-17-2 17-3Z',
  thanks: 'M83 22C63 9 79 1 84 11 93-1 103 12 83 22Z M97 36C86 27 96 24 98 29 104 22 109 31 97 36Z',
  skills: 'M-32 78h26M-19 84H0M-26 90h17',
  education: 'M-91 58C-60 78-33 47-53 43S-59 79-5 63',
  contact: 'M-9 87Q1 85 12 87T35 87M60 88Q73 86 84 88T108 87M17 93q12-2 25 0t23 0',
}

type Props = {
  scene: keyof typeof accents
  className: string
  reaction?: number
}

export default function SceneAvatar({ scene, className, reaction }: Props) {
  // Keep the observed box still, even when the character flies in from off screen.
  const anchor = useRef<HTMLSpanElement>(null)
  const visible = useInView(anchor, { amount: .25 })
  const nearby = useInView(anchor, { once: true, margin: '320px 0px' })
  const sheet = scene === 'thanks' ? 'quotes'
    : ['works', 'about', 'gallery'].includes(scene) ? 'actions' : 'flight'
  const src = `/hero/avatar-${sheet}.webp`
  const artwork = nearby ? {
    '--sheet': sprite(src, 384),
    '--phone-sheet': sheet === 'actions' ? sprite(src, 256) : undefined,
  } as CSSProperties : undefined

  return (
    <span ref={anchor} className={`${styles.anchor} ${styles[scene]} ${className}`}
      aria-hidden="true" data-scene={scene} data-in-view={visible}>
      <span className={styles.travel}>
        <span className={styles.gesture} key={reaction}>
          <span className={styles.pose} data-near={nearby} style={artwork} />
          <svg viewBox="0 0 100 100" className={styles.accent}>
            <path pathLength="1" d={accents[scene]} />
            {scene === 'works' && (
              <path className={styles.arrow} pathLength="1"
                d="M-6 35C-46 28-76 49-62 58S-31 28-77 44Q-99 51-119 84M-121 69L-120 86L-103 81" />
            )}
          </svg>
        </span>
      </span>
    </span>
  )
}
