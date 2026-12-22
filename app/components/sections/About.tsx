'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { useInView } from 'framer-motion'
import { FiArrowDownRight } from 'react-icons/fi'
import AnimatedText from '../common/AnimatedText'
import styles from './About.module.css'

function PhotoStack() {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref)

  return (
    <div className={styles.stack} ref={ref} data-visible={visible}>
      <div className={styles.portrait}>
        <Image src="/avatar.jpg" width={800} height={800} alt="Sijomon P S" />
        <span aria-hidden="true">Sijomon P S</span>
      </div>
      <div className={styles.edit}>
        <Image src="/higlight/Editing.webp" width={480} height={640} alt="Editing a video on my laptop" />
      </div>
      <div className={styles.drawing}>
        <Image src="/higlight/Drawing.webp" width={600} height={800} alt="A pencil portrait I drew" />
      </div>
      <svg className={styles.rays} viewBox="0 0 80 80" aria-hidden="true">
        <path pathLength="1" d="M37 65 6 57M49 47 21 17M64 35 61 5" />
      </svg>
      <svg className={styles.flourish} viewBox="0 0 148 94" aria-hidden="true">
        <path pathLength="1" d="M5 36C30 77 80 81 87 49C94 15 56 28 75 60C87 79 116 75 140 54M119 54L142 52L135 74" />
      </svg>
    </div>
  )
}

export default function About() {
  const storyRef = useRef<HTMLDivElement>(null)
  const storyVisible = useInView(storyRef)
  const contactRef = useRef<HTMLAnchorElement>(null)
  const endVisible = useInView(contactRef, { amount: 'all', margin: '0px 0px -80px 0px' })

  return (
    <section id="about" aria-labelledby="about-heading" className={styles.about}>
      <div className={styles.layout}>
        <AnimatedText variant="title" className={styles.heading}>
          <h2 id="about-heading">
            About <span>me
              <svg viewBox="0 0 110 20" aria-hidden="true">
                <path d="M3 16Q51 -1 107 6Q63 6 39 16" />
              </svg>
            </span>
          </h2>
        </AnimatedText>
        <PhotoStack />
        <div className={styles.story} ref={storyRef} data-about-reading={storyVisible && !endVisible}>
          <AnimatedText variant="right">
            <p>I started out <strong>editing videos and drawing portraits.</strong> Both taught me to notice the small details that make a story feel real.</p>
          </AnimatedText>
          <AnimatedText variant="right">
            <p>I taught myself to build and publish websites, starting with small businesses run by friends. Today, I work with clients as a <strong>freelance full-stack developer.</strong></p>
          </AnimatedText>
          <AnimatedText variant="right">
            <p>I’m based in <strong>Thiruvalla, Kerala</strong> and looking for a full-stack role where I can keep exploring cloud infrastructure and DevOps.</p>
          </AnimatedText>
          <AnimatedText>
            <a href="#contact" ref={contactRef}>
              Let’s talk <FiArrowDownRight aria-hidden="true" />
            </a>
          </AnimatedText>
        </div>
      </div>
    </section>
  )
}
