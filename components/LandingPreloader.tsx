'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './LandingPreloader.module.css'

const PRELOAD_IMAGE = '/1sh-merged-vector-white.webp'
const ASSET_DURATION = 1100
const BAR_FADE_DURATION = 480
const BAR_FILL_DURATION = 1500
const COMPLETE_HOLD_DURATION = 300

export default function LandingPreloader({
  onComplete,
  onLoadingStart,
  loadingProgress = 0,
}: {
  onComplete: () => void
  onLoadingStart?: () => void
  loadingProgress?: number
}) {
  const [phase, setPhase] = useState<'asset' | 'loading'>('asset')
  const fillRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const loadingProgressRef = useRef(loadingProgress)
  loadingProgressRef.current = loadingProgress

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete()
      return
    }

    const assetTimer = window.setTimeout(() => setPhase('loading'), ASSET_DURATION)

    return () => window.clearTimeout(assetTimer)
  }, [onComplete])

  useEffect(() => {
    if (phase !== 'loading') return

    onLoadingStart?.()

    let start = 0
    let frame = 0
    let completionTimer = 0

    const tick = (now: number) => {
      if (!start) start = now
      const elapsed = now - start
      const minimumProgress = Math.min(1, Math.max(0, elapsed - BAR_FADE_DURATION) / BAR_FILL_DURATION)
      const actualProgress = Math.max(0, Math.min(1, loadingProgressRef.current))
      const value = Math.min(minimumProgress, actualProgress)

      if (fillRef.current) fillRef.current.style.transform = `scaleX(${value})`
      barRef.current?.setAttribute('aria-valuenow', String(Math.round(value * 100)))

      if (minimumProgress < 1 || actualProgress < 1) {
        frame = window.requestAnimationFrame(tick)
        return
      }

      completionTimer = window.setTimeout(() => {
        onComplete()
      }, COMPLETE_HOLD_DURATION)
    }

    frame = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(completionTimer)
    }
  }, [onComplete, onLoadingStart, phase])

  const barReady = phase !== 'asset'

  return (
    <div
      className={styles.screen}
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
