import { useEffect, useState } from 'react'

interface LoadingScreenProps {
  onComplete?: () => void
  duration?: number // ms
}

export default function LoadingScreen({ onComplete, duration = 2400 }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)

  // Fix 2: Lock page scroll while LoadingScreen is active
  useEffect(() => {
    const originalOverflow = document.body.style.overflow
    const originalTouchAction = document.body.style.touchAction
    document.body.style.overflow = 'hidden'
    document.body.style.touchAction = 'none'

    return () => {
      document.body.style.overflow = originalOverflow
      document.body.style.touchAction = originalTouchAction
    }
  }, [])

  useEffect(() => {
    const start = performance.now()

    const tick = (now: number) => {
      const elapsed = now - start
      const raw = elapsed / duration

      // Ease-out with a brief hold near 100% before completing
      const eased = raw < 0.85
        ? (raw / 0.85) * 0.92
        : 0.92 + ((raw - 0.85) / 0.15) * 0.08

      setProgress(Math.min(eased, 1))

      if (elapsed < duration) {
        raf = requestAnimationFrame(tick)
      } else {
        setProgress(1)
        setTimeout(() => {
          setExiting(true)
          setTimeout(() => onComplete?.(), 400)
        }, 200)
      }
    }

    let raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [duration, onComplete])

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#0A0B10',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
        opacity: exiting ? 0 : 1,
        transition: exiting ? 'opacity 400ms ease' : 'none',
        gap: '1.25rem',
      }}
    >
      {/* Race track progress bar */}
      <div style={{ width: '280px', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Track shell */}
        <div
          style={{
            position: 'relative',
            height: '2px',
            backgroundColor: 'rgba(244,242,236,0.07)',
            overflow: 'visible',
          }}
        >
          {/* Dashed center line — like a track marking */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: 0,
              right: 0,
              height: '1px',
              backgroundImage: 'repeating-linear-gradient(90deg, rgba(110,112,128,0.25) 0px, rgba(110,112,128,0.25) 6px, transparent 6px, transparent 14px)',
              transform: 'translateY(-50%)',
            }}
          />

          {/* Fill bar */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              height: '100%',
              width: `${progress * 100}%`,
              backgroundColor: '#E0A33C',
              boxShadow: '0 0 8px rgba(224,163,60,0.6), 0 0 24px rgba(224,163,60,0.2)',
              transition: 'width 60ms linear',
            }}
          />

          {/* Leading edge indicator — like a car position marker */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: `${progress * 100}%`,
              transform: 'translate(-50%, -50%)',
              width: '5px',
              height: '5px',
              backgroundColor: '#F4F2EC',
              borderRadius: '50%',
              boxShadow: '0 0 6px rgba(244,242,236,0.8)',
              opacity: progress > 0 && progress < 1 ? 1 : 0,
              transition: 'opacity 200ms ease',
            }}
          />
        </div>

        {/* Percentage & Readout */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '9px',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: '#6E7080',
            }}
          >
            loading your driver
          </span>
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '9px',
              letterSpacing: '0.08em',
              color: '#E0A33C',
              opacity: 0.8,
            }}
          >
            {Math.round(progress * 100)}%
          </span>
        </div>
      </div>
    </div>
  )
}
