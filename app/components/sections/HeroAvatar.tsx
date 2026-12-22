'use client'

import ResponsiveImage from "../common/ResponsiveImage"
import { useState, type CSSProperties, type MouseEvent } from "react"
import { imageVariant } from "../../../lib/portfolioImages"
import { FiRotateCcw } from "react-icons/fi"
import styles from "./HeroAvatar.module.css"

type Pose = "seated" | "leaving" | "away" | "returning"

const frames = {
  "--rise": `url("${imageVariant('/hero/avatar-rise.webp')}")`,
  "--walk": `url("${imageVariant('/hero/avatar-walk.webp')}")`,
} as CSSProperties

export default function HeroAvatar() {
  const [pose, setPose] = useState<Pose>("seated")
  const inTransit = pose === "leaving" || pose === "returning"

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (inTransit) return
    const returning = pose === "away"
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPose(returning ? "seated" : "away")
      return
    }

    const button = event.currentTarget
    const seat = button.getBoundingClientRect()
    const distance = window.innerWidth - seat.left + seat.width * 0.2
    button.style.setProperty("--exit-distance", `${distance}px`)
    button.style.setProperty("--walk-duration", `${Math.max(0.85, distance / 210)}s`)
    button.style.setProperty("--seat-delay", "0ms")
    setPose(returning ? "returning" : "leaving")
  }

  return (
    <div className={styles.perch}>
      <button
        type="button"
        className={styles.avatarButton}
        style={frames}
        data-pose={pose}
        aria-label={pose === "away" ? "Bring the avatar back" : "Make the avatar stand and walk away"}
        aria-disabled={inTransit || undefined}
        onClick={handleClick}
      >
        {pose === "seated" && (
          <>
            <svg className={styles.cueArrow} viewBox="0 0 24 22" aria-hidden="true">
              <path d="M2 3q2 15 19 14m-5-5 5 5-6 4" />
            </svg>
            <span className={styles.clickCue} aria-hidden="true">Click me</span>
          </>
        )}
        {(pose === "seated" || pose === "leaving") && (
          <ResponsiveImage
            src="/hero/beanbag-avatar.webp" loading="eager"
            alt=""
            sizes="(min-width: 641px) 156px, 88px"
            className={styles.seated}
          />
        )}
        <span
          className={styles.rise}
          aria-hidden="true"
          onAnimationEnd={() => {
            if (pose === "returning") setPose("seated")
          }}
        />
        <span
          className={styles.walk}
          aria-hidden="true"
          onAnimationEnd={(event) => {
            if (pose === "leaving" && event.target === event.currentTarget) setPose("away")
          }}
        >
          <span className={styles.stride} />
        </span>
        {pose === "away" && (
          <span className={styles.returnAvatar}><FiRotateCcw aria-hidden="true" /> Bring back</span>
        )}
      </button>
    </div>
  )
}
