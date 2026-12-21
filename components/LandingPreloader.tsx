'use client'

import { useEffect, useState } from 'react'
import styles from './LandingPreloader.module.css'

const DISPLAY_DURATION = 3000
const EXIT_DURATION = 700
const PRELOAD_FRAME = '/preloader/frame-8.png'

let hasPlayedIntro = false

export default function LandingPreloader({ onExitStart }: { onExitStart: () => void }) {
  const [shouldPlay] = useState(() => !hasPlayedIntro)
  const [visible, setVisible] = useState(shouldPlay)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    if (!shouldPlay) return

    hasPlayedIntro = true

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(false)
      return
    }

    const exitTimer = window.setTimeout(() => {
      setExiting(true)
      onExitStart()
    }, DISPLAY_DURATION)
    const removeTimer = window.setTimeout(
      () => setVisible(false),
      DISPLAY_DURATION + EXIT_DURATION,
    )

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(removeTimer)
    }
  }, [onExitStart, shouldPlay])

  if (!visible) return null

  return (
    <div
      className={`${styles.screen} ${exiting ? styles.exiting : ''}`}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className={styles.imageStage} aria-hidden="true">
        <img
          className={styles.frame}
          src={PRELOAD_FRAME}
          alt=""
          loading="eager"
          decoding="async"
          draggable={false}
        />
      </div>
    </div>
  )
}
