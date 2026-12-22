'use client'

import ResponsiveImage from '../common/ResponsiveImage'
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { useInView } from 'framer-motion'
import {
  FiArrowUpRight, FiGrid, FiMaximize2, FiPause, FiPlay, FiRepeat,
} from 'react-icons/fi'
import { highlights } from '../../data/highlights'
import AnimatedText from '../common/AnimatedText'
import HighlightModal from './HighlightModal'
import SceneAvatar from '../common/SceneAvatar'
import styles from './Gallery.module.css'

function useMediaQuery(query: string) {
  // Keep the exported HTML and first client render identical.
  const [matches, setMatches] = useState(false)
  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setMatches(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])
  return matches
}

type PhotoProps = { index: number; onOpen: (index: number) => void }

function Photo({ index, onOpen }: PhotoProps) {
  const photo = highlights[index]
  return (
    <button
      className={styles.photo}
      style={{ '--ratio': photo.width / photo.height } as CSSProperties}
      onClick={() => onOpen(index)}
      aria-label={`Open photo ${index + 1} of ${highlights.length}: ${photo.name}`}
    >
      <ResponsiveImage
        src={photo.image} alt={photo.name} width={photo.width} height={photo.height}
        sizes={`(max-width: 700px) ${Math.ceil(150 * photo.width / photo.height)}px, ${Math.ceil(240 * photo.width / photo.height)}px`}
        draggable={false}
      />
      <FiMaximize2 aria-hidden="true" />
    </button>
  )
}

type RowProps = {
  row: number
  rows: number
  playing: boolean
  onPause: () => void
  onOpen: PhotoProps['onOpen']
}

function PhotoRow({ row, rows, playing, onPause, onOpen }: RowProps) {
  const ref = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; left: number } | null>(null)
  const direction = useRef(1)
  const reverse = row % 2 === 1
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)

  // Native scrolling keeps the images reachable by touch, keyboard and trackpad.
  // Turn around at either edge so each photograph only needs one focusable button.
  useEffect(() => {
    const rail = ref.current
    if (!rail || !playing || hovered || focused) return
    let frame: number
    let last = performance.now()
    let position = Math.abs(rail.scrollLeft)
    const move = (now: number) => {
      const limit = rail.scrollWidth - rail.clientWidth
      const elapsed = Math.min(50, now - last)
      last = now
      position += elapsed * (reverse ? .032 : .026) * direction.current
      if (position >= limit || position <= 0) {
        direction.current = position >= limit ? -1 : 1
        position = Math.min(limit, Math.max(0, position))
      }
      rail.scrollLeft = reverse ? -position : position
      frame = requestAnimationFrame(move)
    }
    frame = requestAnimationFrame(move)
    return () => cancelAnimationFrame(frame)
  }, [playing, hovered, focused, reverse, rows])

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return
    drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft }
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current || !event.isPrimary) return
    const rail = event.currentTarget
    const delta = event.clientX - drag.current.x
    if (Math.abs(delta) < 6 && !rail.hasPointerCapture(event.pointerId)) return
    onPause()
    if (event.pointerType === 'touch') return
    // Capturing only after a drag starts keeps ordinary clicks on the photo.
    rail.setPointerCapture(event.pointerId)
    rail.scrollLeft = drag.current.left - delta
  }

  return (
    <div
      ref={ref} className={styles.row} dir={reverse ? 'rtl' : 'ltr'}
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true) }}
      onPointerLeave={event => {
        setHovered(false)
        if (!event.currentTarget.hasPointerCapture(event.pointerId)) drag.current = null
      }}
      onPointerDown={startDrag} onPointerMove={moveDrag}
      onPointerUp={() => { drag.current = null }}
      onPointerCancel={() => { drag.current = null }}
      onWheel={event => { if (event.deltaX || event.shiftKey) onPause() }}
      onFocus={event => setFocused(event.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
    >
      {highlights.map((photo, index) => index % rows === row &&
        <Photo key={photo.image} index={index} onOpen={onOpen} />
      )}
    </div>
  )
}

function Gallery() {
  const wall = useRef<HTMLDivElement>(null)
  const visible = useInView(wall)
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const rows = useMediaQuery('(max-width: 700px), (max-width: 1100px) and (orientation: portrait)') ? 3 : 2
  const [paused, setPaused] = useState(false)
  const [grid, setGrid] = useState(false)
  const [selected, setSelected] = useState<number | null>(null)

  const playing = visible && !reduced && !paused && selected === null
  return (
    <div className={styles.gallery}>
      <div id="experience" className="sr-only" aria-hidden="true" tabIndex={-1} />
      <div className={styles.header}>
        <AnimatedText variant="title" className={styles.title}>
          <h2 id="gallery-heading">Gallery
            <svg aria-hidden="true" viewBox="0 0 100 82">
              <path d="M9 34Q7 31 14 30L28 29L34 18L55 18L60 28L80 29Q86 29 85 35L84 69Q84 74 79 74L14 73Q9 73 9 67Z" />
              <path d="M59 50C59 31 31 33 32 51C33 70 60 68 59 50ZM69 38L76 38" />
              <path className={styles.flash} d="M69 17L73 5M79 20L89 10M87 26L97 23" />
            </svg>
          </h2>
        </AnimatedText>
        <p>Moments, milestones, and experiences along the way.</p>
        <SceneAvatar scene="gallery" className={styles.photographer} reaction={Number(grid)} />
        <div className={styles.controls}>
          {!grid && !reduced && (
            <button className={styles.pause} onClick={() => setPaused(!paused)}
              aria-label={paused ? 'Play gallery' : 'Pause gallery'}>
              {paused ? <FiPlay /> : <FiPause />}
            </button>
          )}
          <button className={styles.switch} onClick={() => setGrid(!grid)} aria-controls="gallery-photos">
            {grid ? <><FiRepeat /> Photo wall</> : <><FiGrid /> All {highlights.length} photos</>}
          </button>
        </div>
      </div>

      <div id="gallery-photos" ref={wall} className={grid ? styles.grid : styles.wall} data-visible={visible}>
        {grid ? highlights.map((photo, index) =>
          <Photo key={photo.image} index={index} onOpen={setSelected} />
        ) : Array.from({ length: rows }, (_, row) => (
          <PhotoRow key={row} row={row} rows={rows} playing={playing}
            onPause={() => setPaused(true)} onOpen={setSelected} />
        ))}
      </div>

      <div className={styles.footer}>
        {grid ? <a href="#highlights">Back to top ↑</a> : (
          <span className={styles.hint}>
            <svg viewBox="0 0 60 14" aria-hidden="true">
              <path d="M10 1 2 7l8 6M2 7h56M50 1l8 6-8 6" />
            </svg>
            <span>Drag</span><span>Swipe</span> to explore
          </span>
        )}
        <a target="_blank" rel="noopener noreferrer"
          href="https://www.linkedin.com/in/sijomonps/details/certifications/">
          View certificates <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
      {selected !== null && (
        <HighlightModal index={selected} onSelect={setSelected} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}

export default function Experience() {
  return (
    <section id="highlights" aria-labelledby="gallery-heading" className={styles.section}>
      <Gallery />
    </section>
  )
}
