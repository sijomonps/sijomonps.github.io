'use client'

import { useLayoutEffect, useRef, type KeyboardEvent } from 'react'
import Image from 'next/image'
import { useReducedMotion } from 'framer-motion'
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi'
import { highlights, photoSource } from '../../data/highlights'
import { imageVariant } from '../../../lib/portfolioImages.mjs'
import styles from './Gallery.module.css'

type Props = {
  index: number
  onSelect: (index: number) => void
  onClose: () => void
}

export default function HighlightModal({ index, onSelect, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const strip = useRef<HTMLDivElement>(null)
  const swipeStart = useRef<number | null>(null)
  const reduced = useReducedMotion()
  const swiped = useRef(false)
  const photo = highlights[index]

  useLayoutEffect(() => {
    const viewer = dialog.current!
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    viewer.showModal()
    return () => {
      viewer.close()
      document.body.style.overflow = overflow
    }
  }, [])

  useLayoutEffect(() => {
    const rail = strip.current!
    const thumb = rail.children[index] as HTMLButtonElement
    if (rail.contains(document.activeElement)) thumb.focus({ preventScroll: true })
    rail.scrollTo({
      left: thumb.offsetLeft - (rail.clientWidth - thumb.offsetWidth) / 2,
      behavior: reduced || !rail.scrollLeft ? 'instant' : 'smooth',
    })
  }, [index, reduced])

  function step(delta: number) {
    onSelect((index + delta + highlights.length) % highlights.length)
  }

  function navigate(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    switch (event.key) {
      case 'ArrowLeft': step(-1); break
      case 'ArrowRight': step(1); break
      case 'Home': onSelect(0); break
      case 'End': onSelect(highlights.length - 1); break
      default: return
    }
    event.preventDefault()
  }

  return (
    <dialog className={styles.viewer} ref={dialog} aria-label="Gallery photo viewer"
      onCancel={onClose} onKeyDown={navigate}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      <div className={styles.toolbar}>
        <p aria-live="polite" aria-atomic="true">
          {String(index + 1).padStart(2, '0')} <span>/ {highlights.length}</span>
          <span className="sr-only"> {photo.name}</span>
        </p>
        <button aria-label="Close photo viewer" onClick={onClose}><FiX /></button>
      </div>
      <div className={styles.stage}
        onClick={event => { if (!swiped.current && event.target === event.currentTarget) onClose() }}
        onPointerDown={event => {
          swiped.current = false
          swipeStart.current = event.isPrimary ? event.clientX : null
        }}
        onPointerCancel={() => { swipeStart.current = null }}
        onPointerUp={event => {
          if (swipeStart.current === null) return
          const dx = event.clientX - swipeStart.current
          swipeStart.current = null
          swiped.current = Math.abs(dx) > 46
          if (swiped.current) step(dx < 0 ? 1 : -1)
        }}
      >
        <Image key={photo.image} src={photoSource(photo)} alt={photo.name}
          width={photo.width} height={photo.height} loading="eager" draggable={false} />
      </div>
      <div className={styles.navigation}>
        <button aria-label="Previous photo" onClick={() => step(-1)}><FiChevronLeft /></button>
        <div className={styles.strip} ref={strip}>
          {highlights.map((item, i) => (
            <button key={item.image} aria-label={`Photo ${i + 1}: ${item.name}`}
              aria-current={i === index} tabIndex={i === index ? 0 : -1} onClick={() => onSelect(i)}>
              <Image src={imageVariant(item.image, 96)} alt="" width={48} height={48} draggable={false} />
            </button>
          ))}
        </div>
        <button aria-label="Next photo" onClick={() => step(1)}><FiChevronRight /></button>
      </div>
    </dialog>
  )
}
