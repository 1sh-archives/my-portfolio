'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './LandingPreloader.module.css'

const PRELOAD_IMAGE = '/1sh-merged-vector-white.png'
const ASSET_DURATION = 1100
const BAR_FADE_DURATION = 480
const BAR_FILL_DURATION = 1500
const COMPLETE_HOLD_DURATION = 300
const EXIT_DURATION = 700

let hasPlayedIntro = false

export default function LandingPreloader({
  onExitStart,
  onStart,
}: {
  onExitStart: () => void
  onStart: () => void
}) {
  const [shouldPlay] = useState(() => !hasPlayedIntro)
  const [visible, setVisible] = useState(shouldPlay)
  const [phase, setPhase] = useState<'asset' | 'loading' | 'exit'>('asset')
  const fillRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!shouldPlay) {
      onStart()
      return
    }

    hasPlayedIntro = true

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(false)
      onStart()
      return
    }

    const assetTimer = window.setTimeout(() => setPhase('loading'), ASSET_DURATION)

    return () => window.clearTimeout(assetTimer)
  }, [onStart, shouldPlay])

  useEffect(() => {
    if (phase !== 'loading') return

    let start = 0
    let frame = 0
    let completionTimer = 0

    const tick = (now: number) => {
      if (!start) start = now
      const elapsed = now - start
      const value = Math.min(1, Math.max(0, elapsed - BAR_FADE_DURATION) / BAR_FILL_DURATION)

      if (fillRef.current) fillRef.current.style.transform = `scaleX(${value})`
      barRef.current?.setAttribute('aria-valuenow', String(Math.round(value * 100)))

      if (value < 1) {
        frame = window.requestAnimationFrame(tick)
        return
      }

      completionTimer = window.setTimeout(() => {
        setPhase('exit')
        onExitStart()
        onStart()
      }, COMPLETE_HOLD_DURATION)
    }

    frame = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(completionTimer)
    }
  }, [onExitStart, onStart, phase])

  useEffect(() => {
    if (phase !== 'exit') return

    const removeTimer = window.setTimeout(() => setVisible(false), EXIT_DURATION)

    return () => window.clearTimeout(removeTimer)
  }, [phase])

  if (!visible) return null

  const barReady = phase !== 'asset'

  return (
    <div
      className={`${styles.screen} ${phase === 'exit' ? styles.exiting : ''}`}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className={styles.cluster}>
        <div className={styles.markStage} aria-hidden="true">
          <img
            className={styles.asset}
            src={PRELOAD_IMAGE}
            alt=""
            loading="eager"
            decoding="async"
            draggable={false}
          />
        </div>

        <div
          ref={barRef}
          className={`${styles.bar} ${barReady ? styles.barVisible : ''}`}
          role="progressbar"
          aria-label="Loading"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={0}
          aria-hidden={barReady ? undefined : true}
        >
          <span ref={fillRef} className={styles.barFill} />
        </div>
      </div>
    </div>
  )
}
