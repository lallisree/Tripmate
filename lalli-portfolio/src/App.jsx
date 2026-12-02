import { useCallback, useEffect, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AnimatePresence, Cursor, Loader } from './components/Effects'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import { StageContext } from './components/ui'
import { nav } from './data/content'

const validIds = new Set(nav.map((n) => n.id))

function getInitialSection() {
  const h = window.location.hash.replace('#', '').toLowerCase()
  return validIds.has(h) ? h : 'home'
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const [mode, setMode] = useState('deck') // 'deck' = click-to-reveal chapters, 'full' = full vertical scroll
  const [active, setActive] = useState(getInitialSection)
  const [direction, setDirection] = useState(1)

  const navigateTo = useCallback(
    (targetId) => {
      if (!validIds.has(targetId)) return
      if (mode === 'full') {
        setActive(targetId)
        window.history.replaceState(null, '', `#${targetId}`)
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
        return
      }
      const prevIdx = nav.findIndex((n) => n.id === active)
      const nextIdx = nav.findIndex((n) => n.id === targetId)
      setDirection(nextIdx >= prevIdx ? 1 : -1)
      setActive(targetId)
      window.history.replaceState(null, '', `#${targetId}`)
      window.scrollTo({ top: 0, behavior: 'auto' })
    },
    [active, mode]
  )

  const toggleMode = useCallback(() => {
    setMode((m) => (m === 'deck' ? 'full' : 'deck'))
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  // Keyboard arrow navigation between chapters in Stage View
  useEffect(() => {
    if (mode !== 'deck') return
    const onKey = (e) => {
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      const idx = nav.findIndex((n) => n.id === active)
      if (e.key === 'ArrowRight' && idx < nav.length - 1) navigateTo(nav[idx + 1].id)
      if (e.key === 'ArrowLeft' && idx > 0) navigateTo(nav[idx - 1].id)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, mode, navigateTo])

  // Track active section when in Full Scroll View
  useEffect(() => {
    if (mode !== 'full') return
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -50% 0px' }
    )
    nav.forEach((n) => {
      const el = document.getElementById(n.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [mode])

  // Sync with browser hash changes
  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.replace('#', '').toLowerCase()
      if (validIds.has(h)) setActive(h)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const stageValue = useMemo(() => ({ mode, active, navigateTo }), [mode, active, navigateTo])

  const currentIndex = nav.findIndex((n) => n.id === active)
  const currentChapter = nav[currentIndex] || nav[0]
  const prevChapter = currentIndex > 0 ? nav[currentIndex - 1] : null
  const nextChapter = currentIndex < nav.length - 1 ? nav[currentIndex + 1] : null

  const renderSection = (id) => {
    switch (id) {
      case 'home':
        return <Hero ready={!loading} />
      case 'about':
        return <About />
      case 'skills':
        return <Skills />
      case 'projects':
        return <Projects />
      case 'education':
        return <Education />
      case 'certifications':
        return <Certifications />
      case 'contact':
        return <Contact />
      default:
        return <Hero ready={!loading} />
    }
  }

  return (
    <StageContext.Provider value={stageValue}>
      <AnimatePresence>{loading && <Loader done={() => setLoading(false)} />}</AnimatePresence>
      <Cursor />
      <Navbar onToggleMode={toggleMode} />

      {mode === 'deck' ? (
        <main className="relative min-h-screen pb-24">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active}
              custom={direction}
              initial={{ opacity: 0, y: direction * 28, clipPath: direction > 0 ? 'inset(8% 0 0 0)' : 'inset(0 0 8% 0)' }}
              animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0% 0)' }}
              exit={{ opacity: 0, y: direction * -24 }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            >
              {renderSection(active)}
            </motion.div>
          </AnimatePresence>

          {/* Bottom Interactive Chapter Stepper Dock */}
          <aside
            aria-label="Chapter navigation"
            className="fixed inset-x-0 bottom-4 z-40 mx-auto flex w-fit max-w-[94vw] items-center gap-2 rounded-full border border-ink/20 bg-paper/90 px-2.5 py-2 text-ink shadow-[0_12px_35px_rgba(27,25,23,0.16)] backdrop-blur-md"
          >
            <button
              type="button"
              disabled={!prevChapter}
              onClick={() => prevChapter && navigateTo(prevChapter.id)}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors hover:bg-ink hover:text-paper disabled:cursor-not-allowed disabled:opacity-30"
              aria-label={prevChapter ? `Previous: ${prevChapter.label}` : 'No previous chapter'}
            >
              <ArrowLeft size={13} />
              <span className="hidden sm:inline">{prevChapter ? prevChapter.label : 'Start'}</span>
            </button>

            <div className="flex items-center gap-1.5 border-x border-ink/15 px-3">
              {nav.map((item) => {
                const isActive = item.id === active
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    title={`${item.num} ${item.label}`}
                    aria-label={`Go to ${item.label}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isActive ? 'w-7 bg-clay' : 'w-2 bg-ink/25 hover:bg-ink/60'
                    }`}
                  />
                )
              })}
              <span className="ml-2 hidden font-mono text-[10px] uppercase tracking-[0.16em] text-bark md:inline">
                {currentChapter.num} / 06 · {currentChapter.label}
              </span>
            </div>

            <button
              type="button"
              disabled={!nextChapter}
              onClick={() => nextChapter && navigateTo(nextChapter.id)}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors hover:bg-clay hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
              aria-label={nextChapter ? `Next: ${nextChapter.label}` : 'Last chapter'}
            >
              <span className="hidden sm:inline">{nextChapter ? nextChapter.label : 'End'}</span>
              <ArrowRight size={13} />
            </button>
          </aside>
        </main>
      ) : (
        <main>
          <Hero ready={!loading} />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Certifications />
          <Contact />
        </main>
      )}
    </StageContext.Provider>
  )
}
