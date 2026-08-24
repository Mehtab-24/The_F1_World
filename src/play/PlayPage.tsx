import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'

interface Question {
  q: string
  answers: [string, string]
}

const QUESTIONS: Question[] = [
  { q: 'Your ideal lap: precision or raw speed?', answers: ['Precision', 'Raw speed'] },
  { q: "Under pressure, you're: calculated or instinctive?", answers: ['Calculated', 'Instinctive'] },
  { q: 'Pick your circuit: tight technical corners or long flat-out straights?', answers: ['Technical corners', 'Flat-out straights'] },
  { q: 'How do you set up the car: maximum downforce or minimum drag?', answers: ['Max downforce', 'Min drag'] },
  { q: 'When the rain comes in, you: pit immediately or stay out and read it?', answers: ['Pit immediately', 'Stay out'] },
  { q: 'Your driving style signature: late braking or early apex?', answers: ['Late braking', 'Early apex'] },
]

type Screen = 'quiz' | 'building' | 'ready' | 'results'

export default function PlayPage() {
  const [screen, setScreen] = useState<Screen>('quiz')
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answers, setAnswers] = useState<number[]>([])
  const [buildProgress, setBuildProgress] = useState(0)

  // Run the "building" progress bar
  useEffect(() => {
    if (screen !== 'building') return
    const start = performance.now()
    const duration = 2800
    let raf: number

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = t < 0.9 ? t / 0.9 * 0.94 : 0.94 + ((t - 0.9) / 0.1) * 0.06
      setBuildProgress(eased)
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setTimeout(() => setScreen('ready'), 300)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [screen])

  const handleNext = () => {
    if (selected === null) return
    const next = [...answers, selected]
    setAnswers(next)
    setSelected(null)

    if (current < QUESTIONS.length - 1) {
      setCurrent((c) => c + 1)
    } else {
      setScreen('building')
    }
  }

  if (screen === 'building') return <BuildingScreen progress={buildProgress} />
  if (screen === 'ready') return (
    <ReadyScreen
      onRetake={() => { setCurrent(0); setSelected(null); setAnswers([]); setScreen('quiz') }}
      onStartLap={() => setScreen('results')}
    />
  )
  if (screen === 'results') return (
    <RaceResultsScreen
      onRaceAgain={() => { setCurrent(0); setSelected(null); setAnswers([]); setScreen('quiz') }}
    />
  )

  const question = QUESTIONS[current]

  return (
    <div
      style={{
        paddingTop: '52px',
        minHeight: '100vh',
        backgroundColor: '#0A0B10',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '52px 2rem 4rem',
      }}
    >
      <div style={{ width: '100%', maxWidth: '560px', display: 'flex', flexDirection: 'column', gap: '3rem' }}>

        {/* Lap counter + track bar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '9px',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: '#6E7080',
              }}
            >
              Driver profile
            </span>
            {/* Lap counter — legitimate sequential numbering */}
            <span
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '11px',
                letterSpacing: '0.1em',
                color: '#E0A33C',
              }}
            >
              Q{current + 1}
              <span style={{ color: '#6E7080' }}> / {QUESTIONS.length}</span>
            </span>
          </div>

          {/* Segmented track bar */}
          <div
            role="progressbar"
            aria-valuenow={current + 1}
            aria-valuemin={1}
            aria-valuemax={QUESTIONS.length}
            aria-label={`Question ${current + 1} of ${QUESTIONS.length}`}
            style={{ display: 'flex', gap: '3px' }}
          >
            {QUESTIONS.map((_, i) => (
              <div
                key={i}
                aria-hidden="true"
                style={{
                  flex: 1,
                  height: '2px',
                  backgroundColor:
                    i < current
                      ? '#E0A33C'
                      : i === current
                      ? 'rgba(224,163,60,0.4)'
                      : 'rgba(244,242,236,0.07)',
                  transition: 'background-color 300ms ease',
                  boxShadow: i < current ? '0 0 4px rgba(224,163,60,0.4)' : 'none',
                }}
              />
            ))}
          </div>
        </div>

        {/* Question + gear selector — crossfade on advance */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.2, ease: 'easeOut' } }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.12, ease: 'easeIn' } }}
            style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
          >
            <h2
              style={{
                fontFamily: "'Fraunces', Georgia, serif",
                fontSize: 'clamp(24px, 4vw, 34px)',
                fontWeight: 300,
                color: '#F4F2EC',
                letterSpacing: '-0.02em',
                lineHeight: 1.2,
                margin: 0,
              }}
            >
              {question.q}
            </h2>
            <GearSelector
              options={question.answers}
              selected={selected}
              onSelect={setSelected}
            />
          </motion.div>
        </AnimatePresence>

        {/* Next button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            onClick={handleNext}
            disabled={selected === null}
            style={{
              background: 'none',
              border: `1px solid ${selected !== null ? 'rgba(224,163,60,0.4)' : 'rgba(244,242,236,0.08)'}`,
              borderRadius: '2px',
              padding: '0.65rem 1.5rem',
              cursor: selected !== null ? 'pointer' : 'not-allowed',
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '10px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: selected !== null ? '#E0A33C' : '#6E7080',
              transition: 'border-color 150ms ease, color 150ms ease',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            {current < QUESTIONS.length - 1 ? 'Next question' : 'Build my car'}
            <span aria-hidden="true" style={{ opacity: selected !== null ? 1 : 0.3 }}>→</span>
          </button>
        </div>
      </div>
    </div>
  )
}

// Gear selector: two options as a split segmented control with a sliding gate
// Uses role="radiogroup" so AT announces it as a radio group with selection state.
function GearSelector({
  options,
  selected,
  onSelect,
}: {
  options: [string, string]
  selected: number | null
  onSelect: (i: number) => void
}) {
  return (
    <div
      role="radiogroup"
      aria-label="Choose your answer"
      style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
    >
      {/* Gear gate — the main selector track */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          border: '1px solid rgba(244,242,236,0.1)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Sliding fill */}
        {selected !== null && (
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: selected === 0 ? '0%' : '50%',
              width: '50%',
              backgroundColor: 'rgba(224,163,60,0.08)',
              borderLeft: selected === 1 ? '1px solid rgba(224,163,60,0.35)' : 'none',
              borderRight: selected === 0 ? '1px solid rgba(224,163,60,0.35)' : 'none',
              transition: 'left 180ms ease',
              pointerEvents: 'none',
            }}
          />
        )}

        {options.map((label, i) => {
          const isSelected = selected === i
          const isOther = selected !== null && !isSelected
          return (
            <button
              key={i}
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelect(i)}
              style={{
                background: 'none',
                border: 'none',
                borderLeft: i === 1 ? '1px solid rgba(244,242,236,0.08)' : 'none',
                padding: '1.25rem 1.5rem',
                cursor: 'pointer',
                textAlign: 'left',
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem',
              }}
            >
              {/* Gear notch indicator — decorative, hidden from AT */}
              <span
                aria-hidden="true"
                style={{
                  display: 'block',
                  width: isSelected ? '24px' : '8px',
                  height: '2px',
                  backgroundColor: isSelected ? '#E0A33C' : 'rgba(244,242,236,0.15)',
                  transition: 'width 180ms ease, background-color 180ms ease',
                  boxShadow: isSelected ? '0 0 6px rgba(224,163,60,0.5)' : 'none',
                }}
              />
              <span
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '13px',
                  letterSpacing: '0.04em',
                  color: isSelected ? '#F4F2EC' : isOther ? '#7B7D8F' : '#9A9BAA',
                  lineHeight: 1.2,
                  transition: 'color 150ms ease',
                }}
              >
                {label}
              </span>
            </button>
          )
        })}
      </div>

      {/* Position sub-labels — decorative only */}
      <div aria-hidden="true" style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.1rem' }}>
        {options.map((_, i) => (
          <span
            key={i}
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '8px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: selected === i ? '#E0A33C' : 'rgba(110,112,128,0.4)',
              transition: 'color 150ms ease',
              width: '50%',
              textAlign: i === 0 ? 'left' : 'right',
            }}
          >
            {i === 0 ? '← Left' : 'Right →'}
          </span>
        ))}
      </div>
    </div>
  )
}

function BuildingScreen({ progress }: { progress: number }) {
  const labels = ['Analysing driver profile', 'Tuning aerodynamics', 'Calibrating suspension', 'Setting tyre compounds']
  const labelIndex = Math.min(Math.floor(progress * labels.length), labels.length - 1)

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
        gap: '1.5rem',
      }}
    >
      <div style={{ width: '280px', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {/* Segmented build bar — 4 sectors like race track sectors */}
        <div
          role="progressbar"
          aria-valuenow={Math.round(progress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Building your car"
          style={{ display: 'flex', gap: '3px' }}
        >
          {[0, 1, 2, 3].map((i) => {
            const sectorFill = Math.max(0, Math.min(1, progress * 4 - i))
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: '3px',
                  backgroundColor: 'rgba(244,242,236,0.07)',
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: '1px',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: '#E0A33C',
                    transformOrigin: 'left',
                    transform: `scaleX(${sectorFill})`,
                    boxShadow: sectorFill > 0 ? '0 0 6px rgba(224,163,60,0.5)' : 'none',
                    transition: 'transform 80ms linear',
                  }}
                />
              </div>
            )
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '9px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#6E7080',
              transition: 'opacity 300ms ease',
            }}
          >
            {labels[labelIndex]}
          </span>
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '9px',
              color: '#E0A33C',
              opacity: 0.6,
            }}
          >
            {Math.round(progress * 100)}%
          </span>
        </div>
      </div>
    </div>
  )
}

function ReadyScreen({ onRetake, onStartLap }: { onRetake: () => void; onStartLap: () => void }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => { setTimeout(() => setVisible(true), 60) }, [])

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
        gap: '2rem',
        opacity: visible ? 1 : 0,
        transition: 'opacity 500ms ease',
      }}
    >
      {/* Thin horizontal amber line — the car on the grid */}
      <div
        style={{
          width: '80px',
          height: '1px',
          backgroundColor: '#E0A33C',
          boxShadow: '0 0 12px rgba(224,163,60,0.5)',
        }}
      />

      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
        <h2
          style={{
            fontFamily: "'Fraunces', Georgia, serif",
            fontSize: 'clamp(28px, 4vw, 38px)',
            fontWeight: 300,
            color: '#F4F2EC',
            letterSpacing: '-0.02em',
            margin: 0,
            lineHeight: 1.1,
          }}
        >
          Your car is on the grid.
        </h2>
        <p
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '11px',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#6E7080',
            margin: 0,
          }}
        >
          Ready to configure
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
        {/* Primary: start the lap */}
        <button
          onClick={onStartLap}
          style={{
            background: 'none',
            border: '1px solid rgba(224,163,60,0.35)',
            borderRadius: '2px',
            padding: '0.7rem 2rem',
            cursor: 'pointer',
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '10px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#E0A33C',
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(224,163,60,0.7)')}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(224,163,60,0.35)')}
        >
          Start the lap →
        </button>

        {/* Secondary: retake */}
        <button
          onClick={onRetake}
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '9px',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#6E7080',
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#F4F2EC')}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = '#6E7080')}
        >
          Race again
        </button>
      </div>
    </div>
  )
}

// ─── Race results ────────────────────────────────────────────────────────────

function fallbackCopy(text: string, setCopied: (v: boolean) => void) {
  const el = document.createElement('textarea')
  el.value = text
  el.style.cssText = 'position:fixed;top:-9999px;left:-9999px'
  document.body.appendChild(el)
  el.select()
  try { document.execCommand('copy'); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch {}
  document.body.removeChild(el)
}

const LEADERBOARD = [
  { name: 'Mehtab Sandhu', time: '1:24.381', livery: '#E0A33C', you: true },
  { name: 'A. Verstap', time: '1:24.512', livery: '#3B82F6' },
  { name: 'L. Hamilt', time: '1:24.709', livery: '#22C55E' },
  { name: 'C. LeCler', time: '1:25.104', livery: '#EF4444' },
  { name: 'L. Norris', time: '1:25.347', livery: '#F97316' },
]

function RaceResultsScreen({ onRaceAgain }: { onRaceAgain: () => void }) {
  const [visible, setVisible] = useState(false)
  const [copied, setCopied] = useState(false)
  useEffect(() => { setTimeout(() => setVisible(true), 60) }, [])

  const you = LEADERBOARD.find((e) => e.you)!
  const position = LEADERBOARD.findIndex((e) => e.you) + 1

  const handleShare = () => {
    const text = `My lap time: ${you.time} — mehtabsandhu.dev`
    try {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }).catch(() => fallbackCopy(text, setCopied))
    } catch {
      fallbackCopy(text, setCopied)
    }
  }

  return (
    <div
      style={{
        paddingTop: '52px',
        minHeight: '100vh',
        backgroundColor: '#0A0B10',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: '52px 2rem 5rem',
        opacity: visible ? 1 : 0,
        transition: 'opacity 500ms ease',
      }}
    >
      <div style={{ width: '100%', maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '3.5rem', paddingTop: '3.5rem' }}>

        {/* Hero lap time */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '9px',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#6E7080',
            }}
          >
            Fastest lap
          </span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '1.25rem' }}>
            <span
              style={{
                fontFamily: "'Fraunces', Georgia, serif",
                fontSize: 'clamp(52px, 10vw, 84px)',
                fontWeight: 300,
                color: '#E0A33C',
                letterSpacing: '-0.03em',
                lineHeight: 1,
                textShadow: '0 0 40px rgba(224,163,60,0.2)',
              }}
            >
              {you.time}
            </span>
            <span
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '11px',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#6E7080',
                paddingBottom: '0.5rem',
              }}
            >
              P{position}
            </span>
          </div>
          <div style={{ height: '1px', backgroundColor: 'rgba(224,163,60,0.12)', marginTop: '0.5rem' }} />
        </div>

        {/* Shareable result card — visually distinct, screenshot-ready */}
        <div>
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '9px',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#6E7080',
              display: 'block',
              marginBottom: '0.75rem',
            }}
          >
            Result card
          </span>
          <div
            style={{
              backgroundColor: '#131A2B',
              border: '1px solid rgba(224,163,60,0.18)',
              padding: '1.75rem 2rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Subtle corner mark — gives it a "card" feel without rounding */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '3px', height: '100%', backgroundColor: you.livery, opacity: 0.9 }} />

            <div style={{ paddingLeft: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <span
                style={{
                  fontFamily: "'Fraunces', Georgia, serif",
                  fontSize: '22px',
                  fontWeight: 400,
                  color: '#F4F2EC',
                  letterSpacing: '-0.01em',
                  lineHeight: 1,
                }}
              >
                {you.name}
              </span>
              <span
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '9px',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#6E7080',
                }}
              >
                mehtabsandhu.dev
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              {/* Livery swatch */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem' }}>
                <div
                  style={{
                    width: '28px',
                    height: '6px',
                    backgroundColor: you.livery,
                    boxShadow: `0 0 8px ${you.livery}66`,
                  }}
                />
                <span
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '8px',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#6E7080',
                  }}
                >
                  Livery
                </span>
              </div>

              {/* Time */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem' }}>
                <span
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '28px',
                    fontWeight: 500,
                    color: '#E0A33C',
                    letterSpacing: '-0.02em',
                    lineHeight: 1,
                  }}
                >
                  {you.time}
                </span>
                <span
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '8px',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: '#6E7080',
                  }}
                >
                  Lap time · P{position}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Leaderboard */}
        <div>
          <p
            id="leaderboard-label"
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '9px',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#7B7D8F',
              margin: '0 0 0.75rem',
            }}
          >
            Leaderboard
          </p>
          <table
            aria-labelledby="leaderboard-label"
            style={{ width: '100%', borderCollapse: 'collapse' }}
          >
            <thead className="sr-only">
              <tr>
                <th scope="col">Position</th>
                <th scope="col">Livery</th>
                <th scope="col">Driver</th>
                <th scope="col">Lap time</th>
              </tr>
            </thead>
            <tbody>
              {LEADERBOARD.map((entry, i) => (
                <tr
                  key={entry.name}
                  style={{
                    borderTop: `1px solid ${entry.you ? 'rgba(224,163,60,0.2)' : 'rgba(244,242,236,0.06)'}`,
                    borderBottom: i === LEADERBOARD.length - 1
                      ? `1px solid ${entry.you ? 'rgba(224,163,60,0.2)' : 'rgba(244,242,236,0.06)'}`
                      : 'none',
                    backgroundColor: entry.you ? 'rgba(224,163,60,0.03)' : 'transparent',
                  }}
                >
                  <td style={{ padding: '0.85rem 0.75rem 0.85rem 0', fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', letterSpacing: '0.1em', color: i === 0 ? '#E0A33C' : '#7B7D8F', width: '2rem' }}>
                    P{i + 1}
                  </td>
                  <td style={{ padding: '0.85rem 0.75rem', width: '2rem' }}>
                    <div
                      aria-hidden="true"
                      style={{ width: '16px', height: '3px', backgroundColor: entry.livery, opacity: 0.85 }}
                    />
                  </td>
                  <td style={{ padding: '0.85rem 0.75rem', fontFamily: "'IBM Plex Mono', monospace", fontSize: '12px', letterSpacing: '0.04em', color: entry.you ? '#F4F2EC' : '#9A9BAA', width: '100%' }}>
                    {entry.name}
                    {entry.you && (
                      <span aria-label="(your result)" style={{ color: '#E0A33C', marginLeft: '0.5rem', fontSize: '9px', letterSpacing: '0.16em' }}>
                        ← you
                      </span>
                    )}
                  </td>
                  <td style={{ padding: '0.85rem 0 0.85rem 0.75rem', fontFamily: "'IBM Plex Mono', monospace", fontSize: '12px', letterSpacing: '0.06em', color: entry.you ? '#E0A33C' : '#9A9BAA', textAlign: 'right', whiteSpace: 'nowrap' }}>
                    {entry.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <button
            onClick={handleShare}
            style={{
              background: 'none',
              border: '1px solid rgba(224,163,60,0.35)',
              borderRadius: '2px',
              padding: '0.65rem 1.5rem',
              cursor: 'pointer',
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '10px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#E0A33C',
              transition: 'border-color 150ms ease',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(224,163,60,0.7)')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(224,163,60,0.35)')}
          >
            {copied ? 'Link copied ✓' : 'Share result'}
          </button>

          <button
            onClick={onRaceAgain}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '10px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#6E7080',
              transition: 'color 150ms ease',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#F4F2EC')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = '#6E7080')}
          >
            Race again
          </button>
        </div>

      </div>
    </div>
  )
}
