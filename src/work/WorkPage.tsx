interface ExperienceEntry {
  role: string
  company: string
  dates: string
  achievements: string[]
  stat: {
    value: string
    label: string
  }
}

const EXPERIENCE: ExperienceEntry[] = [
  {
    role: 'Full-Stack Developer Intern',
    company: 'AnnexCode India',
    dates: 'Jun 2025 – Aug 2025',
    achievements: [
      'Built and deployed full-stack features using React and Node.js across a production MERN codebase.',
      'Containerized the development environment with Docker, eliminating environment drift across the team.',
    ],
    stat: {
      value: '450ms → 300ms',
      label: 'API response time',
    },
  },
  {
    role: 'Freelance Front-End Developer',
    company: 'Independent Client Project',
    dates: '2026',
    achievements: [
      'Engineered a fully responsive website using TypeScript and React, delivered to spec and on schedule.',
    ],
    stat: {
      value: '+30%',
      label: 'mobile load speed',
    },
  },
]

export default function WorkPage() {
  return (
    <div style={{ paddingTop: '52px', minHeight: '100vh', backgroundColor: '#0A0B10' }}>
      <div
        style={{
          maxWidth: '860px',
          margin: '0 auto',
          padding: '5rem 2rem 6rem',
        }}
      >
        {/* Page header */}
        <header style={{ marginBottom: '4rem' }}>
          <p
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '10px',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: '#E0A33C',
              marginBottom: '1rem',
            }}
          >
            Track record
          </p>
          <h1
            style={{
              fontFamily: "'Fraunces', Georgia, serif",
              fontSize: 'clamp(32px, 5vw, 48px)',
              fontWeight: 300,
              color: '#F4F2EC',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              margin: '0 0 1.5rem',
            }}
          >
            Work
          </h1>

          {/* One-line framing */}
          <p
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '13px',
              lineHeight: 1.7,
              color: '#6E7080',
              margin: '0 0 1.5rem',
              fontStyle: 'italic',
            }}
          >
            {/* PLACEHOLDER: short personal framing line */}
            [ I build things that ship — fast, readable, and leaving the codebase better than I found it. ]
          </p>

          {/* Telemetry divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ height: '1px', flex: 1, backgroundColor: 'rgba(224, 163, 60, 0.15)' }} />
            <span
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '9px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#6E7080',
              }}
            >
              {EXPERIENCE.length} positions
            </span>
          </div>
        </header>

        {/* Experience entries */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {EXPERIENCE.map((entry, i) => (
            <ExperienceRow key={i} entry={entry} isLast={i === EXPERIENCE.length - 1} />
          ))}
        </div>
      </div>
    </div>
  )
}

function ExperienceRow({ entry, isLast }: { entry: ExperienceEntry; isLast: boolean }) {
  return (
    <article
      style={{
        borderTop: '1px solid rgba(244, 242, 236, 0.08)',
        borderBottom: isLast ? '1px solid rgba(244, 242, 236, 0.08)' : 'none',
        padding: '2.75rem 0',
        display: 'grid',
        gridTemplateColumns: '1fr auto',
        gap: '3rem',
        alignItems: 'start',
      }}
    >
      {/* Left: role info + achievements */}
      <div>
        {/* Role + dates row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem 2rem',
            marginBottom: '0.4rem',
          }}
        >
          <h2
            style={{
              fontFamily: "'Fraunces', Georgia, serif",
              fontSize: 'clamp(20px, 2.5vw, 25px)',
              fontWeight: 400,
              color: '#F4F2EC',
              letterSpacing: '-0.01em',
              margin: 0,
            }}
          >
            {entry.role}
          </h2>
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '10px',
              letterSpacing: '0.14em',
              color: '#6E7080',
              whiteSpace: 'nowrap',
            }}
          >
            {entry.dates}
          </span>
        </div>

        {/* Company */}
        <p
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '11px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#E0A33C',
            margin: '0 0 1.5rem',
          }}
        >
          {entry.company}
        </p>

        {/* Achievements */}
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {entry.achievements.map((a, i) => (
            <li
              key={i}
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '12.5px',
                lineHeight: 1.75,
                color: '#9A9BAA',
                display: 'flex',
                gap: '0.75rem',
                alignItems: 'flex-start',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  width: '4px',
                  height: '4px',
                  borderRadius: '50%',
                  backgroundColor: '#E0A33C',
                  marginTop: '0.55em',
                  flexShrink: 0,
                  opacity: 0.6,
                }}
              />
              {a}
            </li>
          ))}
        </ul>
      </div>

      {/* Right: pit-board stat readout */}
      <PitBoard stat={entry.stat} />
    </article>
  )
}

function PitBoard({ stat }: { stat: { value: string; label: string } }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '0.35rem',
        minWidth: '120px',
        padding: '1rem 0 1rem 1.5rem',
        borderLeft: '1px solid rgba(224, 163, 60, 0.18)',
      }}
    >
      {/* Large gold value */}
      <span
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 'clamp(18px, 2.5vw, 24px)',
          fontWeight: 500,
          color: '#E0A33C',
          letterSpacing: '-0.02em',
          lineHeight: 1,
          whiteSpace: 'nowrap',
          textShadow: '0 0 20px rgba(224, 163, 60, 0.25)',
        }}
      >
        {stat.value}
      </span>

      {/* Muted label */}
      <span
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '9px',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: '#6E7080',
          whiteSpace: 'nowrap',
        }}
      >
        {stat.label}
      </span>
    </div>
  )
}
