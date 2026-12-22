'use client'

import { useRef, type CSSProperties } from 'react'
import { useInView } from 'framer-motion'
import AnimatedText from '../common/AnimatedText'
import SceneAvatar from '../common/SceneAvatar'
import styles from './CourseTimeline.module.css'

const education = [
  {
    period: '2019 – 2020',
    title: 'Secondary School',
    institution: 'SCS Higher Secondary School, Thiruvalla',
  },
  {
    period: '2020 – 2022',
    title: 'Higher Secondary',
    subject: 'Commerce Stream',
    institution: 'St. Johns HSS Eraviperoor',
  },
  {
    period: '2022 – 2025',
    title: 'Bachelor of Commerce',
    subject: 'Computer Applications',
    institution: 'Kristu Jyoti College of Management and Technology, Kottayam',
  },
  {
    period: '2025 – 2027',
    title: 'Master of Computer Applications',
    subject: 'Information Technology',
    institution: 'Marian College Kuttikkanam (Autonomous), Kerala',
  },
]

export default function CourseTimeline() {
  const path = useRef<HTMLDivElement>(null)
  const visible = useInView(path, { margin: '0px 0px -40px 0px' })

  return (
    <section id="education" aria-labelledby="education-title" className={styles.section}>
      <div className={styles.intro}>
        <AnimatedText variant="title">
          <h2 id="education-title">
            Education
            <svg aria-hidden="true" viewBox="0 0 90 70">
              <path d="M5 24 43 6l41 17-40 19L5 24Zm15 8v19q24 19 49-1V32M44 24l35 12v18m-4 7 4-8 4 8" />
            </svg>
          </h2>
        </AnimatedText>
        <SceneAvatar scene="education" className={styles.graduate} />
      </div>
      <div ref={path} className={styles.route} data-visible={visible}>
        <svg className={styles.flight} viewBox="0 0 1000 130" preserveAspectRatio="none" aria-hidden="true">
          <path id="education-route" pathLength="1" d="M125 103 C220 103 273 49 375 49 S527 88 625 88 S773 28 875 28 Q930 28 973 6" />
          <use href="#education-route" />
          <g className={styles.plane}>
            <path d="M-19 -14 19 0 -19 14 -11 0Z" />
            <path d="M-11 0 19 0" />
          </g>
        </svg>
        <ol>
          {education.map((item, index) => (
            <li key={item.period} style={{ '--i': index } as CSSProperties}>
              <span className={styles.year}>{item.period}</span>
              <h3>{item.title}</h3>
              {item.subject && <p className={styles.subject}>{item.subject}</p>}
              <p className={styles.institution}>{item.institution}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
