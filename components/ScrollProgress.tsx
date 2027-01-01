'use client'

import { useEffect } from 'react'

export default function ScrollProgress() {
  useEffect(() => {
    let frame = 0

    const updateProgress = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
        const progress =
          scrollableHeight > 0
            ? Math.min(100, Math.max(0, (window.scrollY / scrollableHeight) * 100))
            : 0

        document.documentElement.style.setProperty('--scroll-progress', `${progress}%`)
      })
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(updateProgress)
        : null
    resizeObserver?.observe(document.documentElement)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
      resizeObserver?.disconnect()
      document.documentElement.style.removeProperty('--scroll-progress')
    }
  }, [])

  return null
}
