import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { profile, projects } from '../data/content'
import { Label, Mask, GithubIcon } from './ui'

const arogyamItems = [
  { name: 'Foxtail Millet Pack', cat: 'Millet Foods', price: '₹140' },
  { name: 'Roasted Chia & Flax', cat: 'Seeds', price: '₹190' },
  { name: 'Multi-Grain Health Mix', cat: 'Health Mixes', price: '₹260' },
  { name: 'Ragi Crunch Bites', cat: 'Snacks', price: '₹110' },
]

const tripDestinations = [
  { name: 'Ooty', days: 3, perDay: 2400, offer: '15% Hill-Stay Offer' },
  { name: 'Munnar', days: 4, perDay: 2800, offer: 'Tea Estate Pass' },
  { name: 'Goa', days: 5, perDay: 3500, offer: 'Early Bird 20% Off' },
]

function InteractivePreview({ project }) {
  const [bg, fg, ac] = project.palette
  const [arogyamCat, setArogyamCat] = useState('All')
  const [destIdx, setDestIdx] = useState(0)
  const [tripDays, setTripDays] = useState(3)
  const [portTab, setPortTab] = useState('Profile')

  if (project.previewType === 'arogyam') {
    const cats = ['All', 'Millet Foods', 'Seeds', 'Health Mixes', 'Snacks']
    const filtered = arogyamCat === 'All' ? arogyamItems : arogyamItems.filter((x) => x.cat === arogyamCat)
    return (
      <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden border border-ink p-4 sm:p-6" style={{ background: bg, color: fg }}>
        <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: `${fg}33` }}>
          <div>
            <p className="font-serif text-xl italic leading-none sm:text-2xl">Arogyam</p>
            <p className="font-mono text-[9px] uppercase tracking-widest opacity-70">Healthy Food E-Commerce</p>
          </div>
          <span className="rounded-full px-2.5 py-1 font-mono text-[10px] text-white" style={{ background: ac }}>
            Interactive Demo
          </span>
        </div>

        <div className="my-3 flex flex-wrap gap-1.5">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setArogyamCat(c)}
              className="rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors"
              style={{
                borderColor: arogyamCat === c ? ac : `${fg}40`,
                background: arogyamCat === c ? ac : 'transparent',
                color: arogyamCat === c ? '#fff' : fg,
              }}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid flex-1 grid-cols-2 gap-2.5">
          {filtered.map((item) => (
            <div key={item.name} className="flex flex-col justify-between border p-3" style={{ borderColor: `${fg}33`, background: '#f7f1e6' }}>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-wider" style={{ color: ac }}>
                  {item.cat}
                </p>
                <p className="mt-1 font-serif text-base leading-tight text-ink sm:text-lg">{item.name}</p>
              </div>
              <p className="mt-2 font-mono text-xs font-medium text-ink">{item.price}</p>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (project.previewType === 'tripmate') {
    const dest = tripDestinations[destIdx]
    const total = dest.perDay * tripDays
    return (
      <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden border border-ink p-4 sm:p-6" style={{ background: bg, color: fg }}>
        <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: `${fg}26` }}>
          <div>
            <p className="font-serif text-xl italic leading-none sm:text-2xl">TripMate</p>
            <p className="font-mono text-[9px] uppercase tracking-widest opacity-70">Travel & Budget Planner</p>
          </div>
          <span className="rounded-full px-2.5 py-1 font-mono text-[10px] text-white" style={{ background: ac }}>
            Try Calculator
          </span>
        </div>

        <div className="my-3 flex flex-wrap gap-2">
          {tripDestinations.map((d, i) => (
            <button
              key={d.name}
              type="button"
              onClick={() => {
                setDestIdx(i)
                setTripDays(d.days)
              }}
              className="rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors"
              style={{
                borderColor: destIdx === i ? ac : `${fg}35`,
                background: destIdx === i ? ac : 'transparent',
                color: destIdx === i ? '#fff' : fg,
              }}
            >
              {d.name}
            </button>
          ))}
        </div>

        <div className="grid flex-1 gap-3 border bg-paper p-4 sm:grid-cols-2" style={{ borderColor: `${fg}30` }}>
          <div className="flex flex-col justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-clay">Selected Destination</p>
              <p className="mt-1 font-serif text-3xl italic text-ink">{dest.name}</p>
              <p className="mt-1 font-mono text-[11px] text-bark">{dest.offer}</p>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTripDays((d) => Math.max(1, d - 1))}
                className="size-7 border border-ink/30 font-mono text-sm text-ink hover:bg-ink hover:text-paper"
              >
                -
              </button>
              <span className="font-mono text-xs uppercase text-ink">{tripDays} Days</span>
              <button
                type="button"
                onClick={() => setTripDays((d) => Math.min(14, d + 1))}
                className="size-7 border border-ink/30 font-mono text-sm text-ink hover:bg-ink hover:text-paper"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between border-t pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0" style={{ borderColor: `${fg}22` }}>
            <p className="font-mono text-[10px] uppercase tracking-widest text-bark">Estimated Budget</p>
            <p className="font-serif text-4xl italic text-clay sm:text-5xl">₹{total.toLocaleString('en-IN')}</p>
            <p className="font-mono text-[10px] text-ink/60">₹{dest.perDay}/day · Stay + Travel</p>
          </div>
        </div>
      </div>
    )
  }

  const sections = {
    Profile: 'Lalli Sree S — MERN Stack Developer based in Chennai, K.K. Nagar.',
    Skills: 'HTML5, CSS3, Tailwind CSS 4, React (Vite), Node.js, Express.js, MongoDB, MySQL.',
    Projects: 'Arogyam Healthy Food, TripMate Travel Planner, and Personal Portfolio.',
    Contact: 'lallisree5@gmail.com · 9489131570 · github.com/lallisree',
  }

  return (
    <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden border border-ink p-4 sm:p-6" style={{ background: bg, color: fg }}>
      <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: `${fg}33` }}>
        <div>
          <p className="font-serif text-xl italic leading-none sm:text-2xl">Portfolio Website</p>
          <p className="font-mono text-[9px] uppercase tracking-widest opacity-80">Responsive Showcase</p>
        </div>
        <span className="rounded-full px-2.5 py-1 font-mono text-[10px] text-ink" style={{ background: ac }}>
          Interactive Map
        </span>
      </div>

      <div className="my-3 flex flex-wrap gap-1.5">
        {Object.keys(sections).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setPortTab(s)}
            className="rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors"
            style={{
              borderColor: portTab === s ? ac : `${fg}45`,
              background: portTab === s ? ac : 'transparent',
              color: portTab === s ? '#1b1917' : fg,
            }}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="flex flex-1 flex-col justify-between border p-4" style={{ borderColor: `${fg}40`, background: 'rgba(27,25,23,0.35)' }}>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: ac }}>
          Section · {portTab}
        </p>
        <p className="font-serif text-2xl leading-snug text-paper sm:text-3xl">{sections[portTab]}</p>
        <p className="font-mono text-[10px] uppercase tracking-widest text-paper/60">Clean responsive layout · Easy navigation</p>
      </div>
    </div>
  )
}

export default function Projects() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [detailMode, setDetailMode] = useState('overview') // 'overview' | 'highlights'
  const current = projects[activeIdx]

  const step = (delta) => {
    setActiveIdx((i) => (i + delta + projects.length) % projects.length)
    setDetailMode('overview')
  }

  return (
    <section id="projects" className="relative border-t border-ink/20 py-28 sm:py-36">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label className="mb-5 text-clay">03 — Projects</Label>
            <h2 className="font-serif text-[14vw] leading-[0.86] tracking-[-0.02em] sm:text-[9vw]">
              <Mask text="Selected" /> <Mask text="work" className="italic text-bark" delay={0.12} />
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous project"
              className="rounded-full border border-ink/25 p-2.5 transition-colors hover:border-clay hover:text-clay"
            >
              <ArrowLeft size={16} />
            </button>
            <span className="font-mono text-xs uppercase tracking-widest text-bark">
              0{activeIdx + 1} / 0{projects.length}
            </span>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next project"
              className="rounded-full border border-ink/25 p-2.5 transition-colors hover:border-clay hover:text-clay"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Click-to-Switch Project Selector */}
        <div className="mt-10 grid gap-3 border-y border-ink/20 py-4 md:grid-cols-3">
          {projects.map((p, i) => {
            const isAct = i === activeIdx
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setActiveIdx(i)
                  setDetailMode('overview')
                }}
                className={`flex items-center justify-between rounded-xl border p-4 text-left transition-all ${
                  isAct
                    ? 'border-ink bg-ink text-paper shadow-[6px_6px_0_0_#d4622a]'
                    : 'border-ink/20 bg-paper text-ink hover:border-clay'
                }`}
              >
                <div>
                  <span className={`font-mono text-[10px] uppercase tracking-[0.18em] ${isAct ? 'text-clay' : 'text-bark'}`}>
                    0{i + 1} · {p.subtitle}
                  </span>
                  <p className="mt-1 font-serif text-2xl leading-tight">{p.title}</p>
                </div>
                <ArrowUpRight size={18} className={isAct ? 'text-clay' : 'opacity-40'} />
              </button>
            )
          })}
        </div>

        {/* Active Project Stage */}
        <AnimatePresence mode="wait">
          <motion.article
            key={current.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35 }}
            className="mt-12 grid items-center gap-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <div className="shadow-[10px_10px_0_0_#1b1917]">
                <InteractivePreview project={current} />
              </div>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-bark">
                Interactive project preview — click controls inside the frame above
              </p>
            </div>

            <div className="flex flex-col lg:col-span-5">
              <p className="font-serif text-7xl italic leading-none text-clay sm:text-8xl">0{activeIdx + 1}</p>
              <h3 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">{current.title}</h3>

              {/* Click-to-switch Overview vs Highlights */}
              <div className="mt-5 flex gap-2">
                <button
                  type="button"
                  onClick={() => setDetailMode('overview')}
                  className={`rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    detailMode === 'overview' ? 'bg-ink text-paper' : 'border border-ink/25 text-ink/70 hover:border-ink'
                  }`}
                >
                  Overview
                </button>
                <button
                  type="button"
                  onClick={() => setDetailMode('highlights')}
                  className={`rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    detailMode === 'highlights' ? 'bg-clay text-white' : 'border border-ink/25 text-ink/70 hover:border-clay'
                  }`}
                >
                  Key Features ({current.highlights.length})
                </button>
              </div>

              <AnimatePresence mode="wait">
                {detailMode === 'overview' ? (
                  <motion.p
                    key="ov"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="mt-5 text-base leading-relaxed text-bark sm:text-lg"
                  >
                    {current.desc}
                  </motion.p>
                ) : (
                  <motion.ul
                    key="hl"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="mt-5 space-y-3"
                  >
                    {current.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-base text-ink/85">
                        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-clay" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>

              <ul className="mt-6 flex flex-wrap gap-2">
                {current.tech.map((t) => (
                  <li key={t} className="border border-ink/30 bg-sand/30 px-3 py-1 font-mono text-[11px] uppercase tracking-wider">
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-ink/15 pt-5">
                {current.live ? (
                  <a
                    href={current.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border-b border-clay pb-1 text-sm font-medium text-ink transition-colors hover:text-clay"
                  >
                    Live Demo <ArrowUpRight size={15} />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] uppercase tracking-wider text-bark/80">
                    Interactive preview available on stage
                  </span>
                )}

                <a
                  href={current.repo || profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border-b border-ink/35 pb-1 text-sm font-medium transition-colors hover:border-clay hover:text-clay"
                >
                  <GithubIcon className="size-4" />
                  <span>{current.repo ? 'View Repository' : 'GitHub Profile'}</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  )
}
