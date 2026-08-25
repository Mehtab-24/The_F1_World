import { useState, lazy, Suspense } from 'react'
import AboutMeSection from './AboutMeSection'
import LoadingScreen from './LoadingScreen'

const LazyCinematic3DSection = lazy(() => import('./Cinematic3DSection'))

interface HomePageProps {
  loaded: boolean
  onLoaded: () => void
  onNavigate?: (page: string) => void
}

export default function HomePage({ loaded, onLoaded, onNavigate }: HomePageProps) {
  const [is3DRequested, setIs3DRequested] = useState(false)
  const [is3DReady, setIs3DReady] = useState(false)
  const [isLoadingActive, setIsLoadingActive] = useState(false)

  const handleEnter3D = () => {
    setIs3DRequested(true)
    setIsLoadingActive(true)

    // Trigger programmatic smooth scroll to 3D section once loaded
    setTimeout(() => {
      const el = document.getElementById('cinematic-3d-section')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }, 2800)
  }

  const handleLoadingComplete = () => {
    setIs3DReady(true)
    setIsLoadingActive(false)
    onLoaded()
  }

  return (
    <div className="relative w-full bg-[#0A0B10]">
      {/* 1. Identity & About Me Section (Instant Load with Standalone R3F Avatar Canvas) */}
      <AboutMeSection onEnter3D={handleEnter3D} />

      {/* 2. Loading Screen — Plays on-demand strictly when 3D CTA is clicked */}
      {isLoadingActive && (
        <LoadingScreen onComplete={handleLoadingComplete} duration={2600} />
      )}

      {/* 3. Lazy-Loaded 3D Cinematic Section — Bundle downloads strictly after CTA click */}
      {is3DRequested && (
        <Suspense fallback={null}>
          <LazyCinematic3DSection
            onNavigateToProjects={() => onNavigate?.('Projects')}
          />
        </Suspense>
      )}
    </div>
  )
}
