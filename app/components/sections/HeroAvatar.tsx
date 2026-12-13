'use client'

import Image from "next/image"
import { useState, type MouseEvent } from "react"
import { FiRotateCcw } from "react-icons/fi"
import beanbagAvatar from "../../../public/hero/beanbag-avatar.webp"
import styles from "./HeroAvatar.module.css"

type Pose = "seated" | "leaving" | "away" | "returning"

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
        data-pose={pose}
        aria-label={pose === "away" ? "Bring the avatar back" : "Make the avatar stand and walk away"}
        aria-disabled={inTransit || undefined}
        onClick={handleClick}
      >
        {pose === "seated" && (
          <>
            <svg className={styles.cueArrow} viewBox="0 0 24 22" aria-hidden="true">
              <path d="M20 2c0 8-4 13-12 16m0 0 3-5m-3 5 6 1" />
            </svg>
            <span className={styles.clickCue} aria-hidden="true">Click me</span>
          </>
        )}
        {(pose === "seated" || pose === "leaving") && (
          <Image
            src={beanbagAvatar}
            alt=""
            sizes="(min-width: 640px) 120px, 86px"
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
