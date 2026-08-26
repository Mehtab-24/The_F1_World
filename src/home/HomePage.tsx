import { useState, useCallback, lazy, Suspense } from 'react'
import AboutMeSection from './AboutMeSection'
import LoadingScreen from './LoadingScreen'

const loadCinematic3D = () => import('./Cinematic3DSection')
const LazyCinematic3DSection = lazy(loadCinematic3D)

interface HomePageProps {
  loaded: boolean
  onLoaded: () => void
  onNavigate?: (page: string) => void
}

export default function HomePage({ loaded, onLoaded, onNavigate }: HomePageProps) {
  const [is3DRequested, setIs3DRequested] = useState(false)
  const [isPrefetched, setIsPrefetched] = useState(false)

  // Silent background prefetching of 3D bundle as visitor scrolls into About Me
  const handlePrefetch3D = useCallback(() => {
    if (!isPrefetched) {
      setIsPrefetched(true)
      loadCinematic3D()
    }
  }, [isPrefetched])

  // Fix 1: Single-click CTA — triggers load (if not preloaded) and auto-scrolls the instant mounted
  const handleEnter3D = async () => {
    setIs3DRequested(true)
    await loadCinematic3D()

    // Continuously check RAF until #cinematic-3d-section is mounted in React DOM
    const start = performance.now()
    const checkAndScroll = () => {
      const el = document.getElementById('cinematic-3d-section')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      } else if (performance.now() - start < 4000) {
        requestAnimationFrame(checkAndScroll)
      }
    }
    requestAnimationFrame(checkAndScroll)
  }

  return (
    <div className="relative w-full bg-[#0A0B10]">
      {/* 1. Initial Site Load Screen — "Loading your driver" with body scroll lock strictly on first visit */}
      {!loaded && <LoadingScreen onComplete={onLoaded} duration={2400} />}

      {/* 2. Identity & About Me Section (Instant Load with Standalone R3F Avatar Canvas) */}
      <AboutMeSection
        onEnter3D={handleEnter3D}
        onPrefetch3D={handlePrefetch3D}
      />

      {/* 3. Prefetched / Instant-Mount 3D Cinematic Section */}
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
