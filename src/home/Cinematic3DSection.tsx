import { useState, useEffect } from 'react'
import GarageCanvas, { TelemetryData } from './GarageCanvas'

interface Cinematic3DSectionProps {
  onNavigateToProjects: () => void
}

function getHUDOpacity(p: number, fadeInStart: number, holdStart: number, holdEnd: number, fadeOutEnd: number) {
  if (p < fadeInStart || p > fadeOutEnd) return 0
  if (p >= holdStart && p <= holdEnd) return 1
  if (p < holdStart) return (p - fadeInStart) / (holdStart - fadeInStart)
  return 1 - (p - holdEnd) / (fadeOutEnd - holdEnd)
}

// Gold Corner Bracket Frame Accents for Cards
function CornerBrackets() {
  return (
    <>
      {/* Top-Left Bracket */}
      <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-[#E0A33C] pointer-events-none" />
      {/* Top-Right Bracket */}
      <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t-2 border-r-2 border-[#E0A33C] pointer-events-none" />
      {/* Bottom-Left Bracket */}
      <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-2 border-l-2 border-[#E0A33C] pointer-events-none" />
      {/* Bottom-Right Bracket */}
      <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-[#E0A33C] pointer-events-none" />
    </>
  )
}

export default function Cinematic3DSection({ onNavigateToProjects }: Cinematic3DSectionProps) {
  const [scrollProgress, setScrollProgress] = useState(0)

  // Fix 1: Hidden Debug Mode state (active strictly via ?debug=true)
  const isDebugMode = typeof window !== 'undefined' && window.location.search.includes('debug=true')
  const [useScrubber, setUseScrubber] = useState(false)
  const [debugP, setDebugP] = useState(0)
  const [isOrbitEnabled, setIsOrbitEnabled] = useState(false)
  const [telemetry, setTelemetry] = useState<TelemetryData | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      const el = document.getElementById('cinematic-3d-section')
      if (!el) return
      const rect = el.getBoundingClientRect()
      const totalScrollable = rect.height - window.innerHeight
      if (totalScrollable > 0) {
        const progress = Math.min(1, Math.max(0, -rect.top / totalScrollable))
        setScrollProgress(progress)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Effective progress: if debug scrubber is active, use debugP; otherwise use scrollProgress
  const activeProgress = isDebugMode && useScrubber ? debugP : scrollProgress

  // Wall HUD overlay visibility based on activeProgress inside 3D cinematic
  const projectsOpacity = getHUDOpacity(activeProgress, 0.28, 0.35, 0.48, 0.52)
  const workOpacity = getHUDOpacity(activeProgress, 0.48, 0.55, 0.68, 0.72)
  const contactOpacity = getHUDOpacity(activeProgress, 0.68, 0.75, 0.88, 0.92)

  // Jump timeline to slider percentage
  const handleScrubberChange = (val: number) => {
    setDebugP(val)
    if (!useScrubber) setUseScrubber(true)

    // Optionally scroll window to match scrubbed percentage
    const el = document.getElementById('cinematic-3d-section')
    if (el) {
      const rect = el.getBoundingClientRect()
      const totalScrollable = rect.height - window.innerHeight
      const targetY = window.scrollY + rect.top + val * totalScrollable
      window.scrollTo({ top: targetY, behavior: 'instant' })
    }
  }

  return (
    <div id="cinematic-3d-section" className="relative w-full" style={{ height: '750vh', backgroundColor: '#0A0B10' }}>
      {/* Sticky 3D WebGL Viewport */}
      <div className="sticky top-0 w-full h-screen overflow-hidden z-0">
        <GarageCanvas
          scrollProgress={activeProgress}
          isOrbitEnabled={isDebugMode && isOrbitEnabled}
          onStateUpdate={setTelemetry}
        />

        {/* Sticky Header with Visible "Skip to Projects" Link Present Throughout */}
        <div className="absolute top-4 left-6 right-6 z-20 flex justify-between items-center max-w-7xl mx-auto pointer-events-auto">
          <div className="flex items-center gap-2 bg-[#0A0B10]/80 backdrop-blur px-3 py-1.5 border border-[#1A2030] text-xs font-mono text-[#E0A33C]">
            <span className="w-2 h-2 rounded-full bg-[#E0A33C] animate-pulse" />
            <span>3D CINEMATIC CAM</span>
          </div>

          <button
            onClick={onNavigateToProjects}
            className="px-4 py-1.5 bg-[#131A2B]/90 hover:bg-[#1A233A] border border-[#E0A33C]/60 hover:border-[#E0A33C] text-[#F4F2EC] font-mono text-xs tracking-widest uppercase transition-all shadow-md flex items-center gap-2 cursor-pointer"
          >
            <span>Skip to Projects</span>
            <svg className="w-3.5 h-3.5 text-[#E0A33C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>

        {/* HUD Content Overlays Centered Over 3D Walls */}

        {/* 1. Left Wall HUD Overlay: Projects (Phase C.1) */}
        <div
          className="absolute inset-0 flex items-center justify-center p-6 md:p-12 pointer-events-none z-10 transition-all duration-300 ease-out"
          style={{
            opacity: projectsOpacity,
            transform: `translateY(${(1 - projectsOpacity) * 24}px) scale(${0.96 + projectsOpacity * 0.04})`,
          }}
        >
          <div className="relative w-full max-w-xl bg-[#0A0B10]/80 backdrop-blur-md border border-[#E0A33C]/50 p-6 md:p-8 space-y-4 shadow-[0_0_40px_rgba(0,0,0,0.8)]">
            <CornerBrackets />
            <div className="flex justify-between items-center border-b border-[#E0A33C]/30 pb-2">
              <span className="font-mono text-xs tracking-widest text-[#E0A33C] uppercase">BAY 01 // LEFT WALL</span>
              <span className="font-mono text-xs text-[#6E7080]">PROJECTS TELEMETRY</span>
            </div>
            <h3 className="font-serif text-2xl md:text-3xl text-[#F4F2EC]">Featured Systems &amp; Builds</h3>
            <div className="space-y-3 font-mono text-xs text-[#F4F2EC]/80">
              <div className="p-3 bg-[#131A2B]/60 border border-[#1A2030] flex justify-between items-center">
                <div>
                  <div className="font-bold text-[#E0A33C]">Code-Bhasha</div>
                  <div className="text-[#6E7080] text-[11px]">Multi-lingual Code Compiler</div>
                </div>
                <span className="text-[10px] px-2 py-0.5 bg-[#E0A33C]/10 text-[#E0A33C] border border-[#E0A33C]/30">REACT/NODE</span>
              </div>
              <div className="p-3 bg-[#131A2B]/60 border border-[#1A2030] flex justify-between items-center">
                <div>
                  <div className="font-bold text-[#E0A33C]">AI Stack Auditor</div>
                  <div className="text-[#6E7080] text-[11px]">Automated Codebase Scanner</div>
                </div>
                <span className="text-[10px] px-2 py-0.5 bg-[#E0A33C]/10 text-[#E0A33C] border border-[#E0A33C]/30">PYTHON/LLM</span>
              </div>
            </div>
            <button
              onClick={onNavigateToProjects}
              className="w-full py-2.5 bg-[#E0A33C] hover:bg-[#F0B34C] text-[#0A0B10] font-mono text-xs font-bold tracking-widest uppercase transition-colors pointer-events-auto cursor-pointer"
            >
              View Full Projects Showcase →
            </button>
          </div>
        </div>

        {/* 2. Front Wall HUD Overlay: Work & Telemetry Metrics (Phase C.2) */}
        <div
          className="absolute inset-0 flex items-center justify-center p-6 md:p-12 pointer-events-none z-10 transition-all duration-300 ease-out"
          style={{
            opacity: workOpacity,
            transform: `translateY(${(1 - workOpacity) * 24}px) scale(${0.96 + workOpacity * 0.04})`,
          }}
        >
          <div className="relative w-full max-w-xl bg-[#0A0B10]/80 backdrop-blur-md border border-[#E0A33C]/50 p-6 md:p-8 space-y-4 shadow-[0_0_40px_rgba(0,0,0,0.8)]">
            <CornerBrackets />
            <div className="flex justify-between items-center border-b border-[#E0A33C]/30 pb-2">
              <span className="font-mono text-xs tracking-widest text-[#E0A33C] uppercase">BAY 01 // FRONT WALL</span>
              <span className="font-mono text-xs text-[#6E7080]">WORK &amp; PERFORMANCE</span>
            </div>
            <h3 className="font-serif text-2xl md:text-3xl text-[#F4F2EC]">Telemetry &amp; Impact</h3>
            <div className="grid grid-cols-2 gap-4 font-mono text-xs">
              <div className="p-4 bg-[#131A2B]/80 border border-[#1A2030] text-center space-y-1">
                <div className="text-2xl font-bold text-[#E0A33C]">450ms → 300ms</div>
                <div className="text-[#6E7080] text-[11px]">API Latency Reduction</div>
              </div>
              <div className="p-4 bg-[#131A2B]/80 border border-[#1A2030] text-center space-y-1">
                <div className="text-2xl font-bold text-[#E0A33C]">30%</div>
                <div className="text-[#6E7080] text-[11px]">Load Speed Improvement</div>
              </div>
              <div className="p-4 bg-[#131A2B]/80 border border-[#1A2030] text-center space-y-1">
                <div className="text-2xl font-bold text-[#E0A33C]">99.9%</div>
                <div className="text-[#6E7080] text-[11px]">Service Uptime</div>
              </div>
              <div className="p-4 bg-[#131A2B]/80 border border-[#1A2030] text-center space-y-1">
                <div className="text-2xl font-bold text-[#E0A33C]">SECTOR 01</div>
                <div className="text-[#6E7080] text-[11px]">Paddock Leadership</div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Right Wall HUD Overlay: Contact / Info (Phase C.3) */}
        <div
          className="absolute inset-0 flex items-center justify-center p-6 md:p-12 pointer-events-none z-10 transition-all duration-300 ease-out"
          style={{
            opacity: contactOpacity,
            transform: `translateY(${(1 - contactOpacity) * 24}px) scale(${0.96 + contactOpacity * 0.04})`,
          }}
        >
          <div className="relative w-full max-w-xl bg-[#0A0B10]/80 backdrop-blur-md border border-[#E0A33C]/50 p-6 md:p-8 space-y-4 shadow-[0_0_40px_rgba(0,0,0,0.8)]">
            <CornerBrackets />
            <div className="flex justify-between items-center border-b border-[#E0A33C]/30 pb-2">
              <span className="font-mono text-xs tracking-widest text-[#E0A33C] uppercase">BAY 01 // RIGHT WALL</span>
              <span className="font-mono text-xs text-[#6E7080]">GET IN TOUCH</span>
            </div>
            <h3 className="font-serif text-2xl md:text-3xl text-[#F4F2EC]">Start a Conversation</h3>
            <p className="font-mono text-xs text-[#F4F2EC]/80 leading-relaxed">
              Available for full-stack engineering contracts, AI agent architecture, and technical consulting.
            </p>
            <div className="space-y-2 font-mono text-xs text-[#E0A33C]">
              <div>EMAIL: mehtabsandhu.dev@gmail.com</div>
              <div>LOCATION: Chandigarh, India / Remote</div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator Cue inside 3D Cinematic */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-1.5 bg-[#0A0B10]/80 border border-[#1A2030] text-[10px] font-mono tracking-widest text-[#6E7080] uppercase z-10">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E0A33C] animate-ping" />
          <span>Manual scroll timeline active ({Math.round(activeProgress * 100)}%)</span>
        </div>

        {/* Fix 1: HIDDEN DEBUG MODE PANEL — Active strictly via URL query ?debug=true */}
        {isDebugMode && (
          <div className="absolute bottom-4 right-4 z-50 w-80 bg-[#0A0B10]/95 backdrop-blur-md border border-[#E0A33C] p-4 text-xs font-mono text-[#F4F2EC] space-y-3 shadow-2xl rounded-none pointer-events-auto">
            <div className="flex justify-between items-center border-b border-[#E0A33C]/40 pb-1.5 text-[11px] font-bold text-[#E0A33C]">
              <span>🛠 DEBUG MODE // TELEMETRY</span>
              <span className="px-1.5 py-0.5 bg-[#E0A33C]/20 text-[#E0A33C] border border-[#E0A33C]/50">
                {Math.round(activeProgress * 100)}%
              </span>
            </div>

            {/* Live Telemetry Readout */}
            <div className="space-y-1 text-[11px] text-[#F4F2EC]/90 bg-[#131A2B]/60 p-2 border border-[#1A2030]">
              <div className="text-[#E0A33C] font-semibold">{telemetry?.phase || 'INITIALIZING'}</div>
              <div>Cam Pos: <span className="text-[#8AB4F8]">[{telemetry?.camPos.join(', ') || '0, 0, 0'}]</span></div>
              <div>Target: <span className="text-[#8AB4F8]">[{telemetry?.target.join(', ') || '0, 0, 0'}]</span></div>
              <div>Car Z: <span className="text-[#34A853]">{telemetry?.carZ ?? 0}m</span></div>
            </div>

            {/* Timeline Scrubber Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-[#6E7080] uppercase">
                <span>Timeline Scrubber</span>
                <span>{Math.round(debugP * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={debugP * 100}
                onChange={(e) => handleScrubberChange(Number(e.target.value) / 100)}
                className="w-full accent-[#E0A33C] cursor-pointer"
              />
            </div>

            {/* Debug Controls Toggles */}
            <div className="space-y-1.5 border-t border-[#1A2030] pt-2 text-[11px]">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useScrubber}
                  onChange={(e) => setUseScrubber(e.target.checked)}
                  className="accent-[#E0A33C]"
                />
                <span>Override Timeline with Slider</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isOrbitEnabled}
                  onChange={(e) => setIsOrbitEnabled(e.target.checked)}
                  className="accent-[#E0A33C]"
                />
                <span className={isOrbitEnabled ? 'text-[#E0A33C] font-bold' : ''}>
                  Free OrbitControls (Mouse Camera)
                </span>
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
