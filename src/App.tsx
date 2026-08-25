import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import NavBar from './shared/NavBar'
import ProjectsPage from './projects/ProjectsPage'
import WorkPage from './work/WorkPage'
import ContactPage from './contact/ContactPage'
import HomePage from './home/HomePage'
import PlayPage from './play/PlayPage'

type Page = 'Home' | 'Projects' | 'Work' | 'Contact' | 'Play'

// Single deliberate page transition — fade only, no sliding.
// Fast enough to feel instant, present enough to feel intentional.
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
  // Persists across navigation — loading screen only plays once per session
  const [homeLoaded, setHomeLoaded] = useState(false)

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0A0B10' }}>
      <NavBar activePage={page} onNavigate={(p) => setPage(p as Page)} />

      <AnimatePresence mode="wait">
        {page === 'Home' && (
          <PageShell key="home">
            <HomePage
              loaded={homeLoaded}
              onLoaded={() => setHomeLoaded(true)}
              onNavigate={(p) => setPage(p as Page)}
            />
          </PageShell>
        )}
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
