import LoadingScreen from './LoadingScreen'
import HeroOverlay from './HeroOverlay'

interface HomePageProps {
  loaded: boolean
  onLoaded: () => void
}

export default function HomePage({ loaded, onLoaded }: HomePageProps) {
  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', backgroundColor: '#0A0B10' }}>
      {/* Placeholder for the eventual WebGL canvas */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: '#0A0B10',
          backgroundImage: [
            'radial-gradient(ellipse 80% 60% at 68% 55%, rgba(19,26,43,0.9) 0%, transparent 70%)',
            'linear-gradient(rgba(224,163,60,0.02) 1px, transparent 1px)',
            'linear-gradient(90deg, rgba(224,163,60,0.02) 1px, transparent 1px)',
          ].join(', '),
          backgroundSize: 'auto, 48px 48px, 48px 48px',
        }}
      />

      {/* Loading screen — only shown on first session load */}
      {!loaded && <LoadingScreen onComplete={onLoaded} duration={2600} />}

      {/* Hero text overlay */}
      {loaded && <HeroOverlay />}
    </div>
  )
}
