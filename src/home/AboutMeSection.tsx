import { useState, useEffect } from 'react'
import AvatarHero from './AvatarHero'

interface AboutMeSectionProps {
  onEnter3D: () => void
}

export default function AboutMeSection({ onEnter3D }: AboutMeSectionProps) {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const el = document.getElementById('identity-section')
      if (!el) return
      const rect = el.getBoundingClientRect()
      const totalScrollable = rect.height - window.innerHeight
      if (totalScrollable > 0) {
        // Progress within the identity section (0 to 1)
        const progress = Math.min(1, Math.max(0, -rect.top / totalScrollable))
        setScrollProgress(progress)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Phase calculations based on scrollProgress (0.0 to 1.0 within identity section)
  // Step 1 (Opening Reveal): 0.0 to 0.2
  // Step 2 (Zoom Out & Settle Name): 0.2 to 0.45
  // Step 3 (About Me Fragments Crossfade): 0.45 to 0.85
  // Step 4 (Foreshadow & CTA): 0.85 to 1.0

  // Avatar sizing and positioning transformation
  // At 0.0: Centered large (scale ~ 1.4, centered)
  // At 0.4+: Repositions to right column, smaller scale (~ 0.85)
  const isCentered = scrollProgress < 0.25
  const avatarTransition = Math.min(1, Math.max(0, (scrollProgress - 0.15) / 0.2))

  // Name & Role settle opacity & position
  const nameOpacity = Math.min(1, Math.max(0, (scrollProgress - 0.18) / 0.15))
  const nameTranslateY = (1 - nameOpacity) * 30

  // About Me Fragments (3 steps)
  // Fragment 1: 0.42 -> 0.58
  // Fragment 2: 0.58 -> 0.72
  // Fragment 3: 0.72 -> 0.85
  const frag1Opacity = scrollProgress >= 0.40 && scrollProgress < 0.58 ? Math.sin(((scrollProgress - 0.40) / 0.18) * Math.PI) : 0
  const frag2Opacity = scrollProgress >= 0.56 && scrollProgress < 0.72 ? Math.sin(((scrollProgress - 0.56) / 0.16) * Math.PI) : 0
  const frag3Opacity = scrollProgress >= 0.70 && scrollProgress < 0.85 ? Math.sin(((scrollProgress - 0.70) / 0.15) * Math.PI) : 0

  // Foreshadowing strip intensity
  const foreshadowOpacity = Math.min(1, Math.max(0, (scrollProgress - 0.80) / 0.15))

  return (
    <div id="identity-section" className="relative w-full" style={{ height: '320vh', backgroundColor: '#0A0B10' }}>
      {/* Sticky viewport shell for identity section */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-between p-6 md:p-12 z-10">

        {/* Header HUD Status Line */}
        <div className="flex justify-between items-center w-full max-w-7xl mx-auto border-b border-[#1A2030] pb-3 text-xs tracking-widest text-[#6E7080] font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E0A33C] animate-pulse" />
            <span>PADDOCK identity // SEC.01</span>
          </div>
          <span className="text-[#E0A33C] opacity-80">CAR #44</span>
        </div>

        {/* Main Content Split: Left (Name & About Me), Right (Sticky Avatar) */}
        <div className="relative w-full max-w-7xl mx-auto flex-1 grid grid-cols-1 md:grid-cols-12 items-center gap-8 py-4">

          {/* Left Column: Name, Role, & Progressive About Me Text Fragments */}
          <div className="md:col-span-6 flex flex-col justify-center gap-6 z-20">
            {/* Settling Name & Role (Step 2) */}
            <div
              style={{
                opacity: nameOpacity,
                transform: `translateY(${nameTranslateY}px)`,
                transition: 'opacity 200ms linear, transform 200ms linear',
              }}
            >
              <h1
                style={{
                  fontFamily: "'Fraunces', Georgia, serif",
                  fontSize: 'clamp(42px, 6vw, 84px)',
                  fontWeight: 300,
                  color: '#F4F2EC',
                  letterSpacing: '-0.03em',
                  lineHeight: 0.95,
                  margin: '0 0 0.3em',
                }}
              >
                Mehtab <br />
                Sandhu
              </h1>
              <p className="font-mono text-xs md:text-sm tracking-[0.2em] text-[#E0A33C] uppercase">
                Full-Stack Engineer &amp; AI Systems
              </p>
            </div>

            {/* About Me Progressive Text Fragments (Step 3) */}
            <div className="relative min-h-[140px] flex items-center mt-2 font-mono text-sm md:text-base text-[#F4F2EC]/90 leading-relaxed border-l-2 border-[#E0A33C]/40 pl-4">

              {/* Default Lead-in before scroll crossfade */}
              {scrollProgress < 0.40 && (
                <p className="text-[#6E7080] text-xs uppercase tracking-widest animate-pulse">
                  ↓ Scroll down to explore background
                </p>
              )}

              {/* Fragment 1 */}
              <div
                className="absolute inset-0 flex items-center pr-4 transition-opacity duration-300"
                style={{ opacity: frag1Opacity, pointerEvents: frag1Opacity > 0.1 ? 'auto' : 'none' }}
              >
                <p>
                  Architecting high-performance web applications and intelligent AI systems with precision engineering.
                </p>
              </div>

              {/* Fragment 2 */}
              <div
                className="absolute inset-0 flex items-center pr-4 transition-opacity duration-300"
                style={{ opacity: frag2Opacity, pointerEvents: frag2Opacity > 0.1 ? 'auto' : 'none' }}
              >
                <p>
                  F1 enthusiast blending telemetry aesthetics, real-time 3D graphics, and clean full-stack architecture.
                </p>
              </div>

              {/* Fragment 3 */}
              <div
                className="absolute inset-0 flex items-center pr-4 transition-opacity duration-300"
                style={{ opacity: frag3Opacity, pointerEvents: frag3Opacity > 0.1 ? 'auto' : 'none' }}
              >
                <p>
                  Obsessed with low-latency APIs, reactive user interfaces, and creating memorable digital experiences.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column (or Centered on load): Standalone R3F Avatar Canvas */}
          <div
            className="md:col-span-6 h-[50vh] md:h-[65vh] relative flex items-center justify-center transition-all duration-500 ease-out pointer-events-none"
            style={{
              transform: isCentered
                ? `scale(${1.3 - avatarTransition * 0.3})`
                : `scale(${1.0 - avatarTransition * 0.15})`,
            }}
          >
            <AvatarHero scrollProgress={scrollProgress} />
          </div>
        </div>

        {/* Foreshadowing 3D Hint & CTA (Steps 4 & 5) */}
        <div className="w-full max-w-7xl mx-auto flex flex-col items-center justify-center gap-4 py-4 z-20">

          {/* Foreshadowing 2D/CSS Hint of 3D World (Step 4) */}
          <div
            className="w-full max-w-md flex flex-col items-center gap-1 transition-opacity duration-300"
            style={{ opacity: foreshadowOpacity }}
          >
            {/* Asphalt road line hint with glowing gold grid lines */}
            <div className="w-full h-1 bg-gradient-to-r from-transparent via-[#E0A33C] to-transparent shadow-[0_0_12px_rgba(224,163,60,0.8)]" />
            <span className="font-mono text-[10px] tracking-[0.25em] text-[#6E7080] uppercase">
              Pit Lane Telemetry Ahead
            </span>
          </div>

          {/* Enter 3D World CTA Button (Step 5) */}
          <button
            onClick={onEnter3D}
            className="group relative px-8 py-3.5 bg-[#131A2B] hover:bg-[#1A233A] border border-[#E0A33C]/60 hover:border-[#E0A33C] text-[#F4F2EC] font-mono text-xs tracking-[0.2em] uppercase rounded-none transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(224,163,60,0.4)] flex items-center gap-3 cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#E0A33C] group-hover:scale-125 transition-transform" />
            <span>Enter the 3D World</span>
            <svg
              className="w-4 h-4 text-[#E0A33C] transform group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>

      </div>
    </div>
  )
}
