import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Award, Check } from 'lucide-react'
import { certifications } from '../data/content'
import { Label, Mask, Reveal } from './ui'

export default function Certifications() {
  const [selected, setSelected] = useState(0)

  return (
    <section id="certifications" className="relative min-h-screen py-28 sm:py-36">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Label className="mb-5 text-clay">05 — Certificates</Label>
            <h2 className="font-serif text-[14vw] leading-[0.86] tracking-[-0.02em] sm:text-[9vw]">
              <Mask text="Training &" /> <Mask text="credentials" className="italic text-bark" delay={0.12} />
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-bark">
            Click a certificate card to focus & inspect modules
          </p>
        </div>

        <div className="mt-14 grid gap-px border border-ink bg-ink lg:grid-cols-2">
          {certifications.map((c, i) => {
            const isSelected = selected === i
            return (
              <Reveal key={c.title} delay={i * 0.1} className={isSelected ? 'bg-ink text-paper' : 'bg-paper text-ink'}>
                <button
                  type="button"
                  onClick={() => setSelected(i)}
                  aria-pressed={isSelected}
                  className={`relative flex h-full min-h-[26rem] w-full flex-col justify-between overflow-hidden p-7 text-left transition-colors duration-300 sm:p-10 ${
                    isSelected ? 'bg-ink text-paper' : 'bg-paper text-ink hover:bg-sand/40'
                  }`}
                >
                  <div className="flex w-full items-start justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-clay">
                      <Award size={15} />
                      0{i + 1} — {c.badge}
                    </span>
                    <span className={`font-mono text-xs uppercase tracking-widest ${isSelected ? 'text-paper/70' : 'text-bark'}`}>
                      {c.org}
                    </span>
                  </div>

                  {i === 0 && (
                    <p
                      className={`pointer-events-none absolute -right-2 top-8 font-serif text-[14rem] italic leading-none transition-colors duration-300 ${
                        isSelected ? 'text-bark/35' : 'text-sand/70'
                      }`}
                      aria-hidden="true"
                    >
                      A
                    </p>
                  )}

                  <div className="relative mt-8">
                    <h3 className="max-w-lg font-serif text-3xl leading-tight sm:text-5xl">{c.title}</h3>
                    <p className={`mt-4 max-w-lg text-base leading-relaxed ${isSelected ? 'text-paper/80' : 'text-bark'}`}>
                      {c.text}
                    </p>

                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.25 }}
                          className="mt-6 border-t border-paper/20 pt-5"
                        >
                          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-clay">
                            Covered Areas & Modules
                          </p>
                          <ul className="flex flex-wrap gap-2">
                            {c.topics.map((t) => (
                              <li
                                key={t}
                                className="inline-flex items-center gap-1.5 border border-paper/25 bg-paper/[0.06] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-paper"
                              >
                                <Check size={12} className="text-clay" />
                                {t}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {!isSelected && (
                      <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-clay">
                        Click to inspect {c.topics.length} modules →
                      </p>
                    )}
                  </div>
                </button>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
