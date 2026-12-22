'use client'

import { useRef } from 'react'
import { FiArrowDown, FiArrowUp, FiArrowUpRight, FiGrid, FiHeart, FiSend, FiSettings, FiX } from 'react-icons/fi'
import { sections } from '../../data/sections'
import { sprite } from '../../../lib/portfolioImages'
import styles from './SectionJumpToggle.module.css'

type Props = {
  currentIndex: number
  onJump: (id: string) => void
}

function Portrait({ pose }: { pose: number }) {
  const position = (pose % 4) * 100 / 3 + '% ' + Math.floor(pose / 4) * 100 + '%'
  return <span aria-hidden="true" className={styles.portrait} style={{ backgroundPosition: position, backgroundImage: sprite('/hero/section-guide.webp') }} />
}

export default function SectionJumpToggle({ currentIndex, onJump }: Props) {
  const picker = useRef<HTMLDialogElement>(null)
  const current = sections[currentIndex]
  const next = sections[(currentIndex + 1) % sections.length]
  const last = next.id === 'home'

  return (
    <nav className={styles.navigator} data-scroll-control aria-label="Section shortcuts">
      <div className={styles.dock} data-current={current.id}>
        <button className={styles.guide} type="button" aria-label="Open section navigation"
          aria-haspopup="dialog" aria-controls="section-picker" onClick={() => picker.current?.showModal()}>
          <span key={current.id} className={styles.actor} aria-hidden="true">
            <Portrait pose={current.pose} />
            {current.id === 'recommendations' && <FiHeart />}
            {current.id === 'skills' && <FiSettings />}
            {current.id === 'contact' && <FiSend />}
          </span>
          <span className={styles.grid}><FiGrid aria-hidden="true" /></span>
        </button>
        <button className={styles.next} type="button" aria-label={`Go to ${next.name} section`}
          onClick={() => onJump(next.id)}>
          <span className={styles.copy}>
            <span className={styles.eyebrow}>{last ? 'Back to' : 'Next'}</span>
            <span className={styles.label} key={next.id}>{next.name}</span>
          </span>
          <span className={styles.arrow} aria-hidden="true">
            <svg viewBox="0 0 44 44" className={styles.progress}>
              <circle cx="22" cy="22" r="21" pathLength="1"
                strokeDasharray="1" strokeDashoffset={1 - (currentIndex + 1) / sections.length} />
            </svg>
            {last ? <FiArrowUp /> : <FiArrowDown />}
          </span>
        </button>
      </div>
      <dialog id="section-picker" className={styles.picker} aria-labelledby="section-picker-title" ref={picker}
        onClick={event => { if (event.target === event.currentTarget) picker.current?.close() }}>
        <div>
          <div className={styles.heading}>
            <h2 id="section-picker-title">Jump to</h2>
            <button type="button" aria-label="Close section navigation" onClick={() => picker.current?.close()}>
              <FiX aria-hidden="true" />
            </button>
          </div>
          {sections.map(({ id, name, pose }) => (
            <button key={id} type="button" className={styles.entry}
              aria-current={current.id === id ? 'location' : undefined}
              onClick={() => {
                picker.current?.close()
                onJump(id)
              }}>
              <Portrait pose={pose} />
              {name}
              {current.id === id ? <span>You’re here</span> : <FiArrowUpRight aria-hidden="true" />}
            </button>
          ))}
        </div>
      </dialog>
    </nav>
  )
}
