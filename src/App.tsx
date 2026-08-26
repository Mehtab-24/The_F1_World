import { useState, useRef, useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import NavBar from './shared/NavBar'
import ProjectsPage from './projects/ProjectsPage'
import WorkPage from './work/WorkPage'
import ContactPage from './contact/ContactPage'
import HomePage from './home/HomePage'
import PlayPage from './play/PlayPage'

type Page = 'Home' | 'Projects' | 'Work' | 'Contact' | 'Play'

// Single deliberate page transition for standalone sub-pages
const pageVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.22, ease: 'easeOut' as const } },
  exit: { opacity: 0, transition: { duration: 0.14, ease: 'easeIn' as const } },
}

function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      style={{ minHeight: '100vh' }}
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  const [page, setPage] = useState<Page>('Home')
  const [homeLoaded, setHomeLoaded] = useState(false)
  const savedScrollY = useRef(0)

  // Handle navigation & scroll position persistence
  const handleNavigate = (targetPage: Page) => {
    if (page === 'Home' && targetPage !== 'Home') {
      // Save Home scroll position before navigating away
      savedScrollY.current = window.scrollY
    }

    setPage(targetPage)

    if (targetPage === 'Home') {
      // Restore Home scroll position instantly on return
      requestAnimationFrame(() => {
        window.scrollTo(0, savedScrollY.current)
      })
    } else {
      // Scroll to top for standalone pages
      window.scrollTo(0, 0)
    }
  }

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      if (page === 'Home') {
        requestAnimationFrame(() => {
          window.scrollTo(0, savedScrollY.current)
        })
      }
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [page])

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0A0B10' }}>
      <NavBar activePage={page} onNavigate={(p) => handleNavigate(p as Page)} />

      {/* Persistent Home Page Shell — stays mounted in DOM so 3D WebGL scene & scroll state are preserved */}
      <div style={{ display: page === 'Home' ? 'block' : 'none' }}>
        <HomePage
          loaded={homeLoaded}
          onLoaded={() => setHomeLoaded(true)}
          onNavigate={(p) => handleNavigate(p as Page)}
        />
      </div>

      {/* Standalone Pages with Animated Transitions */}
      <AnimatePresence mode="wait">
        {page === 'Projects' && (
          <PageShell key="projects"><ProjectsPage /></PageShell>
        )}
        {page === 'Work' && (
          <PageShell key="work"><WorkPage /></PageShell>
        )}
        {page === 'Contact' && (
          <PageShell key="contact"><ContactPage /></PageShell>
        )}
        {page === 'Play' && (
          <PageShell key="play"><PlayPage /></PageShell>
        )}
      </AnimatePresence>
    </div>
  )
}
