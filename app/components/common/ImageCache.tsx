'use client'

import { useEffect } from 'react'

export default function ImageCache() {
  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      // HTTP caching remains available when service workers are disabled.
      navigator.serviceWorker.register('/portfolio-images.js').catch(() => {})
    }
  }, [])
  return null
}
