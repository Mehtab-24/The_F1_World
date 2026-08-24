import { useEffect, useState } from 'react'

export default function HeroOverlay() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Slight delay so the fade-in reads as intentional
    const t = setTimeout(() => setVisible(true), 80)
    return () => clearTimeout(t)
  }, [])

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '0 clamp(2rem, 6vw, 7rem)',
        opacity: visible ? 1 : 0,
        transition: 'opacity 600ms ease',
      }}
    >
      {/* Name */}
      <h1
        style={{
          fontFamily: "'Fraunces', Georgia, serif",
          fontSize: 'clamp(48px, 8vw, 96px)',
          fontWeight: 300,
          color: '#F4F2EC',
          letterSpacing: '-0.03em',
          lineHeight: 1.0,
          margin: '0 0 0.4em',
        }}
      >
        Mehtab
        <br />
        Sandhu
      </h1>

      {/* Role line */}
      <p
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 'clamp(11px, 1.4vw, 14px)',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: '#E0A33C',
          margin: 0,
          lineHeight: 1,
        }}
      >
        Full-Stack Engineer &amp; AI Systems
      </p>

      {/* Scroll cue — pinned to bottom left */}
      <ScrollCue />
    </div>
  )
}

function ScrollCue() {
  const [beat, setBeat] = useState(false)

  useEffect(() => {
    const id = setInterval(() => setBeat((b) => !b), 900)
    return () => clearInterval(id)
  }, [])

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '2rem',
        left: 'clamp(2rem, 6vw, 7rem)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        pointerEvents: 'none',
      }}
    >
      {/* Animated tick line */}
      <span
        style={{
          display: 'inline-block',
          width: '1px',
          height: beat ? '18px' : '10px',
          backgroundColor: '#E0A33C',
          opacity: 0.55,
          transition: 'height 450ms ease',
        }}
      />
      <span
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '9px',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: '#6E7080',
        }}
      >
        scroll to start the lap
      </span>
    </div>
  )
}
