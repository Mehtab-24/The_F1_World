import { useState } from 'react'

const NAV_LINKS = ['Home', 'Projects', 'Work', 'Contact', 'Play'] as const
type NavLink = (typeof NAV_LINKS)[number]

interface NavBarProps {
  activePage?: string
  onNavigate?: (page: string) => void
}

export default function NavBar({ activePage, onNavigate }: NavBarProps) {
  const [internalActive, setInternalActive] = useState<NavLink>('Home')
  const active = activePage ?? internalActive

  const handleClick = (link: NavLink) => {
    setInternalActive(link)
    onNavigate?.(link)
  }

  return (
    <nav
      aria-label="Main navigation"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: 'rgba(10, 11, 16, 0.72)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(224, 163, 60, 0.08)',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 2rem',
          height: '52px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo mark */}
        <button
          onClick={() => handleClick('Home')}
          aria-label="Go to home"
          style={{
            background: 'none',
            border: 'none',
            padding: '4px 2px',
            cursor: 'pointer',
            fontFamily: "'Fraunces', Georgia, serif",
            fontSize: '15px',
            fontWeight: 400,
            letterSpacing: '0.18em',
            color: '#E0A33C',
            userSelect: 'none',
            lineHeight: 1,
          }}
        >
          MS
        </button>

        {/* Nav links */}
        <ul
          role="list"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2.5rem',
            listStyle: 'none',
            margin: 0,
            padding: 0,
          }}
        >
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <NavLinkButton
                label={link}
                active={active === link}
                onClick={() => handleClick(link)}
              />
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

function NavLinkButton({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  const [hovered, setHovered] = useState(false)
  const isLit = active || hovered

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-current={active ? 'page' : undefined}
      style={{
        background: 'none',
        border: 'none',
        padding: '4px 0',
        cursor: 'pointer',
        fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
        fontSize: '11px',
        fontWeight: 400,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: isLit ? '#F4F2EC' : '#7B7D8F',
        position: 'relative',
        transition: 'color 150ms ease',
      }}
    >
      {label}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '1.5px',
          backgroundColor: '#E0A33C',
          transform: isLit ? 'scaleX(1)' : 'scaleX(0)',
          transformOrigin: 'left',
          transition: 'transform 150ms ease',
          boxShadow: isLit ? '0 0 6px rgba(224, 163, 60, 0.5)' : 'none',
        }}
      />
    </button>
  )
}
