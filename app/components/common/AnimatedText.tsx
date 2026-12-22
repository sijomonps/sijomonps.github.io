'use client'

import { useInView } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import styles from './AnimatedText.module.css'

type Props = {
  children: ReactNode
  className?: string
  variant?: 'rise' | 'title' | 'left' | 'right' | 'pop'
}

export default function AnimatedText({ children, className, variant = 'rise' }: Props) {
  // Observe the stationary wrapper so moving a child cannot retrigger its own entrance.
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref)
  return (
    <div ref={ref} className={className}>
      <div className={styles.reveal} data-reveal={visible ? variant : undefined}>
        {children}
      </div>
    </div>
  )
}
