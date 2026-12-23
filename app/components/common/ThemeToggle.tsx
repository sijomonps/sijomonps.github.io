'use client'

import { useSyncExternalStore } from 'react'
import styles from './ThemeToggle.module.css'

function isLight() {
  return document.documentElement.dataset.theme === 'light'
}

function setTheme(light: boolean) {
  const root = document.documentElement
  root.dataset.theme = light ? 'light' : 'dark'
  root.classList.toggle('dark', !light)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#faf9f3' : '#09090b')
  window.dispatchEvent(new Event('themechange'))
}

function subscribe(update: () => void) {
  window.addEventListener('themechange', update)
  return () => window.removeEventListener('themechange', update)
}

export function useLightTheme() {
  return useSyncExternalStore(subscribe, isLight, () => false)
}

export default function ThemeToggle() {
  const light = useLightTheme()
  const label = light ? 'Switch to dark mode' : 'Switch to light mode'

  function toggle(button: HTMLButtonElement) {
    const next = !isLight()
    const apply = () => {
      setTheme(next)
      try { localStorage.setItem('portfolio-theme', next ? 'light' : 'dark') }
      catch { /* The switch also works when storage is disabled. */ }
    }
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply()
      return
    }
    const rect = button.getBoundingClientRect()
    const root = document.documentElement
    root.dataset.changingTheme = next ? 'light' : 'dark'
    root.style.setProperty('--dawn-origin', `${rect.left + rect.width / 2}px ${rect.top + rect.height / 2}px`)
    const transition = document.startViewTransition(async () => {
      apply()
      // Give the visible scene a chance to decode before capturing the new view.
      // A slow connection should never delay switching the controls.
      await Promise.resolve()
      const scene = Array.from(document.querySelectorAll<HTMLImageElement>('picture[data-scene] img'))
        .find(img => {
          const rect = img.getBoundingClientRect()
          return rect.top < innerHeight && rect.bottom > 0
        })
      if (scene) await Promise.race([
        scene.decode().catch(() => undefined),
        new Promise(resolve => setTimeout(resolve, 220)),
      ])
    })
    transition.finished.finally(() => {
      if (root.dataset.changingTheme !== (next ? 'light' : 'dark')) return
      delete root.dataset.changingTheme
      root.style.removeProperty('--dawn-origin')
    })
  }

  return (
    <button type="button" className={styles.switcher} title={label}
      role="switch" aria-label="Light mode" aria-checked={light}
      onClick={event => toggle(event.currentTarget)}>
      <svg viewBox="0 0 56 30" aria-hidden="true">
        <g className={styles.stars} fill="#fff5cf">
          <path d="M34 4l.9 3.1L38 8l-3.1.9L34 12l-.9-3.1L30 8l3.1-.9Z" />
          <circle cx="45" cy="11" r="1.2"/><circle cx="28" cy="15" r=".9"/>
        </g>
        <path className={styles.cloud} fill="white" d="M0 15h24q0-4-5-4a6 6 0 0 0-11-1Q3 9 0 15"/>
        <g className={styles.orb}>
          <circle cx="15" cy="14" r="10" />
          <circle className={styles.eclipse} cx="19" cy="10" r="9" />
        </g>
        <path className={styles.ridge} d="M0 24Q8 13 21 20T41 18T56 16V30H0Z"/>
        <path className={styles.bank} d="M0 20Q9 27 22 23T44 23T56 20V30H0Z"/>
      </svg>
    </button>
  )
}
