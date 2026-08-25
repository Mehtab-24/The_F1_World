import { useState, useEffect } from 'react'
import GarageCanvas from './GarageCanvas'

interface Cinematic3DSectionProps {
  onNavigateToProjects: () => void
}

export default function Cinematic3DSection({ onNavigateToProjects }: Cinematic3DSectionProps) {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const el = document.getElementById('cinematic-3d-section')
      if (!el) return
      const rect = el.getBoundingClientRect()
      const totalScrollable = rect.height - window.innerHeight
      if (totalScrollable > 0) {
        // Progress within 3D cinematic section (0.0 to 1.0)
        const progress = Math.min(1, Math.max(0, -rect.top / totalScrollable))
        setScrollProgress(progress)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Wall HUD overlay visibility based on scrollProgress inside 3D cinematic
  // Projects (Left Wall): 0.45 to 0.60
  // Work (Front Wall): 0.60 to 0.75
  // Contact (Right Wall): 0.75 to 0.88
  const projectsOpacity = scrollProgress >= 0.45 && scrollProgress < 0.60 ? Math.sin(((scrollProgress - 0.45) / 0.15) * Math.PI) : 0
  const workOpacity = scrollProgress >= 0.60 && scrollProgress < 0.75 ? Math.sin(((scrollProgress - 0.60) / 0.15) * Math.PI) : 0
  const contactOpacity = scrollProgress >= 0.75 && scrollProgress < 0.88 ? Math.sin(((scrollProgress - 0.75) / 0.13) * Math.PI) : 0

  return (
    <div id="cinematic-3d-section" className="relative w-full" style={{ height: '450vh', backgroundColor: '#0A0B10' }}>
      {/* Sticky 3D WebGL Viewport */}
      <div className="sticky top-0 w-full h-screen overflow-hidden z-0">
        <GarageCanvas scrollProgress={scrollProgress} />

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

        {/* HUD Content Overlays Layered Over 3D Walls */}

        {/* 1. Left Wall HUD Overlay: Projects (Phase C.1) */}
        <div
          className="absolute inset-0 flex items-center justify-start p-8 md:p-16 pointer-events-none transition-opacity duration-300 z-10"
          style={{ opacity: projectsOpacity }}
        >
          <div className="w-full max-w-lg bg-[#0A0B10]/85 backdrop-blur-md border border-[#E0A33C]/50 p-6 md:p-8 space-y-4 shadow-2xl">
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
              className="w-full py-2 bg-[#E0A33C] hover:bg-[#F0B34C] text-[#0A0B10] font-mono text-xs font-bold tracking-widest uppercase transition-colors pointer-events-auto cursor-pointer"
            >
              View Full Projects Showcase →
            </button>
          </div>
        </div>

        {/* 2. Front Wall HUD Overlay: Work & Telemetry Metrics (Phase C.2) */}
        <div
          className="absolute inset-0 flex items-center justify-center p-8 pointer-events-none transition-opacity duration-300 z-10"
          style={{ opacity: workOpacity }}
        >
          <div className="w-full max-w-xl bg-[#0A0B10]/85 backdrop-blur-md border border-[#E0A33C]/50 p-6 md:p-8 space-y-4 shadow-2xl">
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
          className="absolute inset-0 flex items-center justify-end p-8 md:p-16 pointer-events-none transition-opacity duration-300 z-10"
          style={{ opacity: contactOpacity }}
        >
          <div className="w-full max-w-lg bg-[#0A0B10]/85 backdrop-blur-md border border-[#E0A33C]/50 p-6 md:p-8 space-y-4 shadow-2xl">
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
          <span>Manual scroll timeline active ({Math.round(scrollProgress * 100)}%)</span>
        </div>
      </div>
    </div>
  )
}
