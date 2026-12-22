'use client'

import ResponsiveImage from '../common/ResponsiveImage'
import { useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiPause, FiPlay, FiX } from 'react-icons/fi'
import { FaLinkedin } from 'react-icons/fa6'
import { recommendations } from '../../data/recommendations'
import AnimatedText from '../common/AnimatedText'
import SceneAvatar from '../common/SceneAvatar'
import styles from './Recommendations.module.css'

export default function Recommendations() {
  const section = useRef<HTMLElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const start = useRef<number | null>(null)
  const visible = useInView(section, { amount: .22 })
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reading, setReading] = useState(false)
  const current = recommendations[active]
  const count = recommendations.length

  function choose(index: number) {
    setPaused(true)
    setActive((index + count) % count)
  }

  return (
    <section id="recommendations" aria-labelledby="recommendations-title" className={styles.section}
      ref={section} data-visible={visible} data-playing={visible && !paused && !reading}>
      <div className={styles.intro}>
        <AnimatedText variant="title">
          <h2 id="recommendations-title">What people <span>say
            <svg viewBox="0 0 160 38" aria-hidden="true">
              <path pathLength="1" d="M4 31Q64 4 155 8Q88 14 45 31" />
            </svg>
          </span></h2>
        </AnimatedText>
        <SceneAvatar scene="thanks" className={styles.listener} reaction={active} />
      </div>

      <div className={styles.feature}
        onPointerEnter={e => { if (e.pointerType === 'mouse') setReading(true) }}
        onPointerLeave={() => setReading(false)}
        onPointerDown={e => { start.current = e.isPrimary ? e.clientX : null }}
        onPointerCancel={() => { start.current = null }}
        onPointerUp={e => {
          if (start.current === null) return
          const dx = e.clientX - start.current
          if (Math.abs(dx) > 48) choose(active + (dx < 0 ? 1 : -1))
          start.current = null
        }}
        aria-live={paused ? 'polite' : 'off'}
      >
        {recommendations.map((person, i) => (
          <figure key={person.id} aria-hidden={active !== i}>
            <blockquote>“{person.previewText}”</blockquote>
            <figcaption>
              <strong>{person.name}</strong>
              <span>{person.role.split(' | ')[0]}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className={styles.controls} role="group" aria-label="Choose a recommendation"
        onKeyDown={e => {
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
          e.preventDefault()
          choose(active + (e.key === 'ArrowRight' ? 1 : -1))
        }}>
        <button aria-label="Previous recommendation" onClick={() => choose(active - 1)}><FiArrowLeft /></button>
        {recommendations.map((person, i) => (
          <button key={person.id} className={styles.portrait} aria-pressed={active === i}
            aria-label={`Recommendation from ${person.name}`} onClick={() => choose(i)}>
            <ResponsiveImage src={person.avatar} sizes="72px" width={72} height={72} alt="" />
            {active === i && (
              <svg aria-hidden="true" viewBox="0 0 72 72">
                <circle pathLength="1" cx="36" cy="36" r="35"
                  onAnimationEnd={() => setActive((i + 1) % count)} />
              </svg>
            )}
          </button>
        ))}
        <button aria-label="Next recommendation" onClick={() => choose(active + 1)}><FiArrowRight /></button>
      </div>
      <div className={styles.actions}>
        <button onClick={() => { setPaused(true); dialog.current?.showModal() }}>
          Read full recommendation <FiArrowUpRight />
        </button>
        <button className={styles.play} aria-label={paused ? 'Play recommendations' : 'Pause recommendations'}
          onClick={() => setPaused(!paused)}>
          {paused ? <FiPlay /> : <FiPause />}
        </button>
      </div>

      <dialog ref={dialog} aria-label={`Full recommendation from ${current.name}`} className={styles.dialog}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}>
        <div>
          <button aria-label="Close recommendation" onClick={() => dialog.current?.close()}><FiX /></button>
          <ResponsiveImage src={current.avatar} sizes="72px" width={72} height={72} alt="" />
          <h3>{current.name}</h3>
          <p>{current.role}<br />{current.institution}</p>
          <blockquote>{current.fullText}</blockquote>
          <p><FaLinkedin aria-hidden="true" /> LinkedIn · {current.date}</p>
        </div>
      </dialog>
    </section>
  )
}
