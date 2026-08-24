import { useState } from 'react'

const LINKS = [
  {
    label: 'Email',
    href: 'mailto:hello@example.com',
    display: 'hello@example.com',
    external: false,
  },
  {
    label: 'GitHub',
    href: 'https://github.com',
    display: 'github.com/ms',
    external: true,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    display: 'linkedin.com/in/ms',
    external: true,
  },
]

export default function ContactPage() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [formOpen, setFormOpen] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div
      style={{
        paddingTop: '52px',
        minHeight: '100vh',
        backgroundColor: '#0A0B10',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Single spotlight */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(224,163,60,0.045) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '480px',
          padding: '0 2rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '3rem',
        }}
      >
        {/* Heading */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <h1
            style={{
              fontFamily: "'Fraunces', Georgia, serif",
              fontSize: 'clamp(36px, 6vw, 52px)',
              fontWeight: 300,
              color: '#F4F2EC',
              letterSpacing: '-0.02em',
              lineHeight: 1.05,
              margin: 0,
            }}
          >
            Say hello.
          </h1>
          <p
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '12px',
              lineHeight: 1.75,
              color: '#7B7D8F',
              margin: 0,
              maxWidth: '360px',
              fontStyle: 'italic',
            }}
          >
            [ I'm always open to a good conversation — about code, ideas, or what to build next. ]
          </p>
        </div>

        {/* Direct contact links */}
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column' }}>
          {LINKS.map((link, i) => (
            <ContactLink key={link.label} link={link} isLast={i === LINKS.length - 1} />
          ))}
        </div>

        {/* Secondary: form toggle */}
        {!formOpen && !sent && (
          <button
            onClick={() => setFormOpen(true)}
            style={{
              background: 'none',
              border: 'none',
              padding: '4px 0',
              cursor: 'pointer',
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '10px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#7B7D8F',
              transition: 'color 150ms ease',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#F4F2EC')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = '#7B7D8F')}
          >
            <span aria-hidden="true" style={{ display: 'inline-block', width: '12px', height: '1px', backgroundColor: 'currentColor' }} />
            Or send a message
          </button>
        )}

        {/* Minimal contact form */}
        {formOpen && !sent && (
          <form
            onSubmit={handleSubmit}
            style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}
            aria-label="Send a message"
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', textAlign: 'left' }}>
              <label htmlFor="contact-name" style={labelStyle}>Name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="Your name"
                value={formState.name}
                onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                required
                style={inputStyle}
                onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(224,163,60,0.4)'; e.currentTarget.style.outline = '2px solid #E0A33C'; e.currentTarget.style.outlineOffset = '2px' }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(244,242,236,0.08)'; e.currentTarget.style.outline = 'none' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', textAlign: 'left' }}>
              <label htmlFor="contact-email" style={labelStyle}>Email</label>
              <input
                id="contact-email"
                type="email"
                placeholder="your@email.com"
                value={formState.email}
                onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                required
                style={inputStyle}
                onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(224,163,60,0.4)'; e.currentTarget.style.outline = '2px solid #E0A33C'; e.currentTarget.style.outlineOffset = '2px' }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(244,242,236,0.08)'; e.currentTarget.style.outline = 'none' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', textAlign: 'left' }}>
              <label htmlFor="contact-message" style={labelStyle}>Message</label>
              <textarea
                id="contact-message"
                placeholder="What's on your mind?"
                value={formState.message}
                onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                required
                rows={4}
                style={{ ...inputStyle, resize: 'none', lineHeight: 1.7 }}
                onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(224,163,60,0.4)'; e.currentTarget.style.outline = '2px solid #E0A33C'; e.currentTarget.style.outlineOffset = '2px' }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(244,242,236,0.08)'; e.currentTarget.style.outline = 'none' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <button
                type="submit"
                style={submitStyle}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(224,163,60,0.6)')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(224,163,60,0.25)')}
              >
                Send message
              </button>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: '4px 0',
                  cursor: 'pointer',
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '10px',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#7B7D8F',
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {sent && (
          <p
            role="status"
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '11px',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#E0A33C',
            }}
          >
            Message received. I'll be in touch.
          </p>
        )}
      </div>
    </div>
  )
}

function ContactLink({
  link,
  isLast,
}: {
  link: { label: string; href: string; display: string; external: boolean }
  isLast: boolean
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <a
      href={link.href}
      target={link.external ? '_blank' : undefined}
      rel={link.external ? 'noreferrer' : undefined}
      aria-label={link.external ? `${link.label} — opens in new tab` : link.label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1.1rem 0',
        borderTop: '1px solid rgba(244,242,236,0.07)',
        borderBottom: isLast ? '1px solid rgba(244,242,236,0.07)' : 'none',
        textDecoration: 'none',
        borderTopColor: hovered ? 'rgba(224,163,60,0.2)' : 'rgba(244,242,236,0.07)',
        transition: 'border-color 150ms ease',
      }}
    >
      <span
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '10px',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: '#7B7D8F',
        }}
      >
        {link.label}
      </span>
      <span
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '12px',
          letterSpacing: '0.04em',
          color: hovered ? '#F4F2EC' : '#9A9BAA',
          transition: 'color 150ms ease',
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
        }}
      >
        {link.display}
        <span
          aria-hidden="true"
          style={{
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateX(0)' : 'translateX(-4px)',
            transition: 'opacity 150ms ease, transform 150ms ease',
            color: '#E0A33C',
          }}
        >
          →
        </span>
      </span>
    </a>
  )
}

const labelStyle: React.CSSProperties = {
  fontFamily: "'IBM Plex Mono', monospace",
  fontSize: '9px',
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  color: '#7B7D8F',
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  backgroundColor: 'rgba(19, 26, 43, 0.5)',
  border: '1px solid rgba(244,242,236,0.08)',
  borderRadius: '2px',
  padding: '0.75rem 1rem',
  fontFamily: "'IBM Plex Mono', monospace",
  fontSize: '12px',
  color: '#F4F2EC',
  letterSpacing: '0.04em',
  transition: 'border-color 150ms ease',
  boxSizing: 'border-box',
}

const submitStyle: React.CSSProperties = {
  background: 'none',
  border: '1px solid rgba(224,163,60,0.25)',
  borderRadius: '2px',
  padding: '0.6rem 1.25rem',
  cursor: 'pointer',
  fontFamily: "'IBM Plex Mono', monospace",
  fontSize: '10px',
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: '#E0A33C',
  transition: 'border-color 150ms ease',
}
