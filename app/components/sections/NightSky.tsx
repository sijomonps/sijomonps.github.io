'use client'

import { useEffect, useRef } from 'react'
import { useLightTheme } from '../common/ThemeToggle'
import styles from './Hero.module.css'

// Horizontal anchor, starting height along the flight, duration and relative size.
const flights = [
  [.16, .36, 28, 1], [.225, .15, 34, .45], [.10, .64, 41, .36],
  [.28, .04, 37, .24], [.38, .52, 46, .2], [.64, .94, 32, .26],
  [.72, .07, 42, .32], [.805, .25, 36, .52], [.87, .48, 26, .86],
  [.95, .11, 38, .34], [.91, .8, 45, .25],
] as const

// Paint the folded paper, flame and halo once. Each flight reuses this sprite.
function lanternSprite() {
  const sprite = document.createElement('canvas')
  sprite.width = sprite.height = 256
  const pen = sprite.getContext('2d')!
  pen.translate(128, 128)
  const halo = pen.createRadialGradient(0, 6, 0, 0, 6, 120)
  halo.addColorStop(0, '#ffcd71e6')
  halo.addColorStop(.34, '#ff91395e')
  halo.addColorStop(1, '#ff742000')
  pen.fillStyle = halo
  pen.fillRect(-128, -128, 256, 256)
  const paper = pen.createLinearGradient(0, -39, 0, 32)
  paper.addColorStop(0, '#ff7341')
  paper.addColorStop(.48, '#ffac49')
  paper.addColorStop(.85, '#fff798')
  paper.addColorStop(1, '#ffad47')
  pen.fillStyle = paper
  pen.fill(new Path2D('M-27 -31 Q-25 -39 0 -39 T27 -31 Q30 -4 18 31 Q0 37 -18 31 Q-30 -4 -27 -31'))
  pen.fillStyle = '#c742214d'
  pen.fill(new Path2D('M-27 -31 L-15 -35 Q-16 0 -10 30 L-18 31 Q-30 -4 -27 -31 M27 -31 L17 -34 L12 30 L18 31 Q30 -4 27 -31'))
  pen.fillStyle = '#fff9cc6b'
  pen.fill(new Path2D('M-13 -36 Q-15 0 -9 28 L-7 28 L-11 -36 M-24 -13 Q0 -17 24 -13 Q0 -14 -24 -12'))
  pen.beginPath()
  pen.ellipse(0, 31, 18, 4, 0, 0, Math.PI * 2)
  pen.fillStyle = '#df5b27'
  pen.fill()
  pen.fillStyle = '#ffffdc'
  pen.fill(new Path2D('M-5 31 Q-7 23 3 11 Q1 21 6 26 Q8 35 -5 31'))
  return sprite
}

// Two folded panels and a flexible ribbon, in units of one kite width.
function drawKite(ctx: CanvasRenderingContext2D, size: number, time: number) {
  ctx.scale(size, size)
  ctx.rotate(.34)
  ctx.fillStyle = '#e85530'
  ctx.fill(new Path2D('M0 -.5 L-.48 -.1 L0 .68 Z'))
  ctx.fillStyle = '#ffad39'
  ctx.fill(new Path2D('M0 -.5 L.48 -.1 L0 .68 Z'))
  ctx.strokeStyle = '#913b24'
  ctx.lineWidth = .032
  ctx.beginPath()
  ctx.moveTo(0, .68)
  for (let i = 1; i <= 20; i++) {
    const x = Math.sin(time * 3 - i * .36) * i * .016
    const y = .68 + i * .073
    ctx.lineTo(x, y)
    if (i % 8 === 0) {
      ctx.save()
      ctx.translate(x, y)
      ctx.fillStyle = '#db492b'
      ctx.fill(new Path2D('M-.12 -.1 L.12 .1 V-.1 L-.12 .1 Z'))
      ctx.restore()
    }
  }
  ctx.stroke()
}

type Release = { x: number, y: number, start: number }
const clamp = (value: number) => Math.max(0, Math.min(1, value))

export default function NightSky({ paused }: { paused: boolean }) {
  const day = useLightTheme()
  const ref = useRef<HTMLCanvasElement>(null)
  const elapsed = useRef(0)
  const releases = useRef<Release[]>([])

  useEffect(() => {
    const canvas = ref.current
    const hero = canvas?.closest('section')
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || !hero || paused) return

    const sprite = day ? null : lanternSprite()
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const portrait = matchMedia('(max-aspect-ratio: 4/5)')
    let width = 0, height = 0, frame = 0, last = 0
    let wind = 0, target = 0

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw)
      if (last && now - last < 1000 / 30 - 1) return
      const dt = last ? Math.min((now - last) / 1000, .08) : 0
      last = now
      elapsed.current += dt
      const t = elapsed.current
      wind += (target - wind) * (1 - Math.exp(-dt * 3))
      const water = portrait.matches ? .81 : .78
      const scale = Math.min(48, width * .055, height * .052)
      ctx.clearRect(0, 0, width, height)

      const fly = (x: number, y: number, size: number, phase: number, opacity: number) => {
        if (opacity <= 0) return
        const light = opacity * (.92 + .06 * Math.sin(t * 4 + phase) + .02 * Math.cos(t * 9))
        ctx.save()
        ctx.globalAlpha = light
        ctx.translate(x, y)
        ctx.rotate(.16 * Math.sin(t * .94 + phase) + wind * .09)
        if (!sprite) {
          drawKite(ctx, size, t + phase)
          ctx.restore()
          return
        }
        ctx.drawImage(sprite, -size * 1.8, -size * 1.8, size * 3.6, size * 3.6)
        ctx.fillStyle = '#ffe5a1'
        for (let j = 0; j < 5; j++) {
          const drift = (t * .5 + j * .2) % 1
          ctx.globalAlpha = light * (1 - drift)
          ctx.fillRect(Math.sin(phase + j * 9 + drift * 4) * size * drift * .5,
            size * (.6 + drift * 1.2), 1.4, 1.8)
        }
        ctx.restore()
        // Broken reflections stay below the shore and ripple independently.
        if (x < width * .12 || x > width * .93 || y < height * .36) return
        ctx.fillStyle = '#ffce77'
        for (let j = 0; j < 10; j++) {
          const wave = Math.sin(t * 2 + j * 17 + phase)
          ctx.globalAlpha = light * .55 * (1 - j / 10)
          ctx.fillRect(x + wave * size * .35 - size * .25, height * water + 6 + j * size * .21,
            size * (.55 + wave * .3), 1.4)
        }
        ctx.globalAlpha = 1
      }

      flights.forEach(([anchor, offset, seconds, depth], i) => {
        if (day && i !== 0 && i !== 2 && i !== 8) return
        const progress = (offset + t / seconds) % 1
        const y = water - .04 - progress * .72
        const side = anchor < .5 ? -1 : 1
        const lane = portrait.matches ? anchor + side * clamp((.63 - y) * 6) * .09 : anchor
        const sway = (Math.sin(i * 7 + t * .45) * .45 + wind) * scale * depth
        const x = Math.max(width * .047, Math.min(width * .953, lane * width + sway))
        // The title, controls and moon need clear sky even on narrow screens.
        const edge = Math.abs(x / width - .5)
        const clear = clamp((edge - (portrait.matches ? .35 : .235)) * 14)
        const moonX = portrait.matches ? .84 : .81
        const moonY = portrait.matches ? .16 : .21
        const moonGap = Math.hypot(x - moonX * width, (y - moonY) * height)
        const visibility = Math.max(clear, clamp((y - .57) * 12)) * clamp(moonGap / scale - 1)
        const fade = clamp(progress * 12) * clamp((.88 - progress) * 6)
        fly(x, y * height, scale * depth * (.72 + progress * .65), i * 7, fade * visibility)
      })

      releases.current = releases.current.filter(({ x, y, start }) => {
        const age = t - start
        const px = x * width, py = y * height
        if (age < 1.5) {
          ctx.strokeStyle = day ? '#137886' : '#ffe4a2'
          for (const delay of [0, .25]) {
            const p = clamp((age - delay) / 1.25)
            const radius = scale * 2 * Math.sqrt(p)
            ctx.globalAlpha = .8 * (1 - p)
            ctx.beginPath()
            ctx.ellipse(px, py, radius, radius * (y >= water ? .17 : 1), 0, 0, Math.PI * 2)
            ctx.stroke()
          }
          ctx.globalAlpha = 1
        }
        fly(px + scale * (Math.sin(age * 1.4) * .6 + wind * .3), py - age * height * .095,
          scale * .85 * clamp(age * 3), start, clamp(6 - age))
        return age < 6
      })
    }

    function sync() {
      cancelAnimationFrame(frame)
      last = 0
      if (!reduce.matches && !document.hidden) frame = requestAnimationFrame(draw)
    }
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 1.5)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    })
    function steer(event: PointerEvent) {
      if (event.pointerType === 'mouse') target = event.clientX / innerWidth * 2 - 1
    }
    function reset() { target = 0 }
    const release = (event: MouseEvent) => {
      if (reduce.matches || !(event.target instanceof Element) ||
          event.target.closest('a,button,nav,h1,p') || !event.detail) return
      const rect = canvas.getBoundingClientRect()
      releases.current = [...releases.current.slice(-3), {
        x: (event.clientX - rect.left) / rect.width,
        y: (event.clientY - rect.top) / rect.height,
        start: elapsed.current,
      }]
    }
    resize.observe(canvas)
    hero.addEventListener('pointermove', steer)
    hero.addEventListener('pointerleave', reset)
    hero.addEventListener('click', release)
    document.addEventListener('visibilitychange', sync)
    reduce.addEventListener('change', sync)
    sync()
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      hero.removeEventListener('pointermove', steer)
      hero.removeEventListener('pointerleave', reset)
      hero.removeEventListener('click', release)
      document.removeEventListener('visibilitychange', sync)
      reduce.removeEventListener('change', sync)
    }
  }, [paused, day])

  return <canvas key={day ? 'day' : 'night'} className={styles.lanterns} ref={ref} aria-hidden="true" />
}
