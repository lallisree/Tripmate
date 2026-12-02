import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { education } from '../data/content'
import { Label, Mask, Reveal } from './ui'

export default function Education() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section id="education" className="relative min-h-screen bg-sand/50 py-28 sm:py-36">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Label className="mb-5 text-clay">04 — Education</Label>
            <h2 className="font-serif text-[14vw] leading-[0.86] tracking-[-0.02em] sm:text-[9vw]">
              <Mask text="Where I" /> <Mask text="learned" className="italic text-bark" delay={0.12} />
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-bark">
            Click an institution to view details
          </p>
        </div>

        <ol className="mt-14 border-t border-ink">
          {education.map((e, i) => {
            const isOpen = openIdx === i
            return (
              <li key={e.title}>
                <Reveal delay={i * 0.08}>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className={`w-full border-b border-ink/30 py-8 text-left transition-colors md:px-5 ${
                      isOpen ? 'bg-paper/85' : 'hover:bg-paper/45'
                    }`}
                  >
                    <div className="grid items-baseline gap-4 md:grid-cols-[12rem_1fr_auto]">
                      <p className="font-mono text-sm tracking-widest text-clay">{e.years}</p>
                      <div>
                        <h3 className="font-serif text-4xl leading-tight sm:text-5xl">{e.title}</h3>
                        <p className="mt-2 text-lg text-ink/90">{e.place}</p>
                        <p className="mt-0.5 text-sm text-bark">{e.affiliation}</p>
                        <p className="mt-2 font-mono text-xs uppercase tracking-widest text-ink/55">{e.meta}</p>
                      </div>
                      <div className="flex items-center justify-between gap-4 md:flex-col md:items-end">
                        <p className="font-serif text-5xl italic text-ink sm:text-7xl">{e.score}</p>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-clay">
                          {isOpen ? 'Hide details' : 'Details'}
                          <ChevronDown size={14} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                        </span>
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 border-t border-ink/15 pt-4 md:ml-[12rem]">
                            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-clay">Academic Focus</p>
                            <p className="mt-1.5 max-w-2xl text-base leading-relaxed text-bark">{e.focus}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
