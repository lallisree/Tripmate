import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowLeft, ArrowRight, MousePointerClick } from 'lucide-react'
import { skills } from '../data/content'
import { Label, Mask } from './ui'

export default function Skills() {
  const allSkills = useMemo(
    () =>
      skills.flatMap((g, gi) =>
        g.items.map((item) => ({
          ...item,
          group: g.group,
          tag: g.tag,
          groupNum: `0${gi + 1}`,
          key: `${g.group}::${item.name}`,
        }))
      ),
    []
  )

  const [activeGroup, setActiveGroup] = useState('All')
  const [selectedKey, setSelectedKey] = useState(allSkills[0].key)

  const visibleGroups = activeGroup === 'All' ? skills : skills.filter((g) => g.group === activeGroup)
  const selectedIndex = Math.max(
    0,
    allSkills.findIndex((s) => s.key === selectedKey)
  )
  const selected = allSkills[selectedIndex] || allSkills[0]

  const selectGroup = (group) => {
    setActiveGroup(group)
    if (group !== 'All') {
      const first = allSkills.find((s) => s.group === group)
      if (first) setSelectedKey(first.key)
    }
  }

  const stepSkill = (delta) => {
    const nextIdx = (selectedIndex + delta + allSkills.length) % allSkills.length
    const next = allSkills[nextIdx]
    setSelectedKey(next.key)
    if (activeGroup !== 'All' && next.group !== activeGroup) {
      setActiveGroup(next.group)
    }
  }

  return (
    <section id="skills" className="relative overflow-hidden py-28 sm:py-36">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label className="mb-5 text-clay">02 — Technical Skills</Label>
            <h2 className="font-serif text-[14vw] leading-[0.86] tracking-[-0.02em] sm:text-[9vw]">
              <Mask text="Tools of" /> <Mask text="the trade." className="italic text-bark" delay={0.12} />
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-sand/40 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-bark">
            <MousePointerClick size={14} className="text-clay" />
            <span>Click a category or skill to inspect</span>
          </div>
        </div>

        {/* Clickable Category Filter Bar */}
        <div className="mt-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => selectGroup('All')}
            className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
              activeGroup === 'All'
                ? 'bg-ink text-paper'
                : 'border border-ink/20 text-ink/75 hover:border-clay hover:text-clay'
            }`}
          >
            All Categories ({skills.length})
          </button>
          {skills.map((g, gi) => {
            const isAct = activeGroup === g.group
            return (
              <button
                key={g.group}
                type="button"
                onClick={() => selectGroup(g.group)}
                className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  isAct
                    ? 'bg-clay text-white'
                    : 'border border-ink/20 text-ink/75 hover:border-clay hover:text-clay'
                }`}
              >
                0{gi + 1} · {g.group}
              </button>
            )
          })}
        </div>

        {/* Main Grid: Skill Matrix + Click-Driven Inspector Panel */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="border-t border-ink lg:col-span-7">
            {visibleGroups.map((g) => {
              const gi = skills.findIndex((s) => s.group === g.group)
              return (
                <div key={g.group} className="border-b border-ink/20 py-7">
                  <div className="mb-4 flex items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-clay">0{gi + 1}</span>
                      <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-ink">{g.group}</h3>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-bark">{g.tag}</span>
                  </div>

                  <ul className="flex flex-wrap gap-2.5">
                    {g.items.map((item) => {
                      const key = `${g.group}::${item.name}`
                      const isSelected = selectedKey === key
                      return (
                        <li key={item.name}>
                          <motion.button
                            type="button"
                            onClick={() => setSelectedKey(key)}
                            whileTap={{ scale: 0.96 }}
                            className={`rounded-full border px-4 py-2 font-sans text-sm font-medium transition-all sm:px-5 sm:py-2.5 sm:text-base ${
                              isSelected
                                ? 'border-clay bg-clay text-white shadow-[4px_4px_0_0_#1b1917]'
                                : 'border-ink/25 bg-paper text-ink hover:border-ink'
                            }`}
                          >
                            {item.name}
                          </motion.button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )
            })}
          </div>

          {/* Click-to-Inspect Skill Dossier Card */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="border border-ink bg-ink p-6 text-paper shadow-[10px_10px_0_0_#d4622a] sm:p-8">
              <div className="flex items-center justify-between border-b border-paper/15 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-clay">
                  Skill Inspector · {String(selectedIndex + 1).padStart(2, '0')} / {allSkills.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepSkill(-1)}
                    aria-label="Previous skill"
                    className="rounded-full border border-paper/25 p-1.5 text-paper/80 transition-colors hover:border-clay hover:text-clay"
                  >
                    <ArrowLeft size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSkill(1)}
                    aria-label="Next skill"
                    className="rounded-full border border-paper/25 p-1.5 text-paper/80 transition-colors hover:border-clay hover:text-clay"
                  >
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selected.key}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.24 }}
                  className="pt-6"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-sand/70">
                    {selected.groupNum} · {selected.group}
                  </p>
                  <h3 className="mt-2 font-serif text-4xl italic leading-tight text-paper sm:text-5xl">
                    {selected.name}
                  </h3>
                  <span className="mt-4 inline-block rounded-full border border-clay/50 bg-clay/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-clay">
                    {selected.role}
                  </span>
                  <p className="mt-5 text-base leading-relaxed text-paper/80">{selected.detail}</p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 flex items-center justify-between border-t border-paper/15 pt-4 font-mono text-[10px] uppercase tracking-widest text-paper/45">
                <span>Resume Verified</span>
                <span>{allSkills.length} Total Technologies</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Kinetic Typography Strip */}
      <div className="mt-20 overflow-hidden border-y border-ink/15 py-4 text-bark/45 select-none" aria-hidden="true">
        <div className="marquee flex w-max gap-8 font-serif text-5xl italic sm:text-6xl">
          {[...skills, ...skills, ...skills].map((g, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap">
              {g.group}
              <span className="text-clay">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
