import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Layers, Rows3, X } from 'lucide-react'
import { nav, profile } from '../data/content'
import { useStage } from './ui'

export default function Navbar({ onToggleMode }) {
  const { mode, active, navigateTo } = useStage()
  const [open, setOpen] = useState(false)

  const currentItem = nav.find((n) => n.id === active) || nav[0]
  const isDark = mode === 'deck' && currentItem.dark

  const handleSelect = (id) => {
    setOpen(false)
    navigateTo(id)
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          isDark ? 'text-paper' : 'text-ink'
        }`}
      >
        <nav aria-label="Primary" className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 py-4 sm:px-10">
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="group flex items-baseline gap-2.5 text-left"
          >
            <span className="font-serif text-2xl italic tracking-tight">{profile.displayName}</span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-clay sm:inline">
              {currentItem.num}
            </span>
          </button>

          {/* Desktop Click-to-Navigate Pill Deck */}
          <ul
            className={`hidden items-center gap-1 rounded-full border p-1.5 backdrop-blur-md transition-colors duration-500 lg:flex ${
              isDark
                ? 'border-paper/15 bg-ink/80 shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
                : 'border-ink/15 bg-paper/85 shadow-[0_8px_30px_rgba(27,25,23,0.08)]'
            }`}
          >
            {nav.map((n) => {
              const isActive = active === n.id
              return (
                <li key={n.id} className="relative">
                  <button
                    type="button"
                    onClick={() => handleSelect(n.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative z-10 flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      isActive
                        ? 'text-white'
                        : isDark
                          ? 'text-paper/70 hover:text-paper'
                          : 'text-ink/70 hover:text-ink'
                    }`}
                  >
                    <span className={`text-[9px] ${isActive ? 'text-white/80' : 'text-clay'}`}>{n.num}</span>
                    <span>{n.label}</span>
                  </button>
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-clay"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleMode}
              title={mode === 'deck' ? 'Switch to Full Scroll View' : 'Switch to Chapter Deck View'}
              className={`hidden items-center gap-1.5 rounded-full border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors sm:inline-flex ${
                isDark
                  ? 'border-paper/20 bg-ink/70 text-paper/80 hover:border-clay hover:text-clay'
                  : 'border-ink/20 bg-paper/80 text-ink/80 hover:border-clay hover:text-clay'
              }`}
            >
              {mode === 'deck' ? <Rows3 size={13} /> : <Layers size={13} />}
              <span>{mode === 'deck' ? 'Full View' : 'Stage View'}</span>
            </button>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] backdrop-blur-md lg:hidden ${
                isDark ? 'border-paper/25 bg-ink/80 text-paper' : 'border-ink/25 bg-paper/85 text-ink'
              }`}
            >
              <span className="size-1.5 rounded-full bg-clay" />
              <span>Menu · {currentItem.num}</span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-ink px-6 py-5 text-paper sm:px-10"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-2xl italic">{profile.displayName}</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onToggleMode()
                    setOpen(false)
                  }}
                  className="rounded-full border border-paper/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/80"
                >
                  {mode === 'deck' ? 'Full View' : 'Stage View'}
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="rounded-full border border-paper/25 p-2 text-paper"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <ul className="my-8 flex flex-1 flex-col justify-center gap-1.5">
              {nav.map((n, i) => {
                const isActive = active === n.id
                return (
                  <motion.li
                    key={n.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.18 + i * 0.04 }}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelect(n.id)}
                      className={`flex w-full items-baseline gap-4 text-left font-serif text-4xl transition-colors sm:text-6xl ${
                        isActive ? 'italic text-clay' : 'text-paper hover:text-clay'
                      }`}
                    >
                      <span className="font-mono text-xs text-paper/45">{n.num}</span>
                      <span>{n.label}</span>
                      {isActive && <span className="ml-auto font-mono text-[10px] uppercase tracking-widest text-clay">Active</span>}
                    </button>
                  </motion.li>
                )
              })}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-paper/15 pt-4 font-mono text-[11px] uppercase tracking-widest text-paper/50">
              <span>{profile.location}</span>
              <span>Click a chapter to open</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
