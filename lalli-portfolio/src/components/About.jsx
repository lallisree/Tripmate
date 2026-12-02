import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowUpRight, Download } from 'lucide-react'
import { Label, Reveal, useStage } from './ui'
import { education, certifications, profile } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

const tabs = [
  { id: 'facts', label: '01 · Quick Facts' },
  { id: 'focus', label: '02 · Career Goal' },
  { id: 'links', label: '03 · Direct Links' },
]

export default function About() {
  const root = useRef(null)
  const { mode, navigateTo } = useStage()
  const [tab, setTab] = useState('facts')

  useEffect(() => {
    if (mode === 'deck') return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.w',
        { opacity: 0.18 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: { trigger: '.statement', start: 'top 80%', end: 'bottom 45%', scrub: true },
        }
      )
      gsap.fromTo(
        '.photo-clip',
        { clipPath: 'inset(100% 0 0 0)' },
        {
          clipPath: 'inset(0% 0 0 0)',
          duration: 1.2,
          ease: 'power4.inOut',
          scrollTrigger: { trigger: '.photo-clip', start: 'top 85%' },
        }
      )
    }, root)
    return () => ctx.revert()
  }, [mode])

  const words = profile.summary.split(' ')

  return (
    <section id="about" ref={root} className="relative min-h-screen bg-ink py-28 text-paper sm:py-36">
      <div className="mx-auto grid max-w-[1600px] gap-14 px-5 sm:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:pt-8">
          <Label className="mb-6 text-clay">01 — Professional Summary</Label>
          <motion.div
            initial={mode === 'deck' ? { clipPath: 'inset(100% 0 0 0)' } : false}
            animate={mode === 'deck' ? { clipPath: 'inset(0% 0 0 0)' } : undefined}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="photo-clip relative aspect-[4/5] overflow-hidden border border-paper/15"
          >
            <img
              src={profile.photo}
              alt="Portrait of Lalli Sree S"
              loading="lazy"
              width="720"
              height="900"
              className="photo-img h-full w-full object-cover object-top"
            />
          </motion.div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[11px] uppercase tracking-widest text-paper/55">
              {profile.displayName} — {profile.location}
            </p>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-clay hover:underline"
            >
              <Download size={13} /> Resume PDF
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="statement font-serif text-[2rem] leading-[1.12] sm:text-5xl xl:text-6xl">
            {words.map((w, i) => (
              <motion.span
                key={i}
                initial={mode === 'deck' ? { opacity: 0.15, y: 12 } : false}
                animate={mode === 'deck' ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.45, delay: Math.min(i * 0.015, 0.45) }}
                className="w inline-block pr-[0.25em]"
              >
                {w}
              </motion.span>
            ))}
          </p>

          {/* Click-to-switch Profile Dossier Tabs */}
          <Reveal delay={0.15} className="mt-12">
            <div className="flex flex-wrap gap-2 border-b border-paper/20 pb-4">
              {tabs.map((t) => {
                const active = tab === t.id
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      active
                        ? 'bg-clay text-white'
                        : 'border border-paper/20 text-paper/70 hover:border-paper/50 hover:text-paper'
                    }`}
                  >
                    {t.label}
                  </button>
                )
              })}
            </div>

            <AnimatePresence mode="wait">
              {tab === 'facts' && (
                <motion.dl
                  key="facts"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="mt-2"
                >
                  <div className="grid gap-1 border-b border-paper/15 py-5 sm:grid-cols-[11rem_1fr]">
                    <dt className="font-mono text-xs uppercase tracking-[0.16em] text-clay">Based In</dt>
                    <dd className="text-lg">{profile.location}</dd>
                  </div>
                  <div className="grid gap-1 border-b border-paper/15 py-5 sm:grid-cols-[11rem_1fr]">
                    <dt className="font-mono text-xs uppercase tracking-[0.16em] text-clay">Degree</dt>
                    <dd className="text-lg">
                      {education[0].title} — {education[0].place}, {education[0].affiliation} ({education[0].meta} · {education[0].score})
                    </dd>
                  </div>
                  <div className="grid gap-1 border-b border-paper/15 py-5 sm:grid-cols-[11rem_1fr]">
                    <dt className="font-mono text-xs uppercase tracking-[0.16em] text-clay">MERN Training</dt>
                    <dd className="text-lg">
                      {certifications[0].org} — {certifications[0].badge} ({certifications[0].title})
                    </dd>
                  </div>
                </motion.dl>
              )}

              {tab === 'focus' && (
                <motion.div
                  key="focus"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="mt-6 space-y-5 rounded-2xl border border-paper/15 bg-paper/[0.04] p-6"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-clay">Objective & Mindset</p>
                  <p className="text-lg leading-relaxed text-paper/85">
                    Passionate about problem-solving, learning new technologies, and creating efficient software solutions across the MERN stack (MongoDB, Express.js, React.js, and Node.js). Seeking an opportunity to apply technical skills and grow professionally in a dynamic IT environment.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => navigateTo('skills')}
                      className="inline-flex items-center gap-2 rounded-full bg-clay px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-white"
                    >
                      Inspect Skills <ArrowUpRight size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('projects')}
                      className="inline-flex items-center gap-2 rounded-full border border-paper/30 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-paper hover:border-clay hover:text-clay"
                    >
                      View Projects <ArrowUpRight size={14} />
                    </button>
                  </div>
                </motion.div>
              )}

              {tab === 'links' && (
                <motion.div
                  key="links"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="mt-6 grid gap-3 sm:grid-cols-2"
                >
                  {[
                    ['Email', profile.email, `mailto:${profile.email}`],
                    ['Phone', profile.phone, `tel:${profile.phone}`],
                    ['GitHub', profile.githubHandle, profile.github],
                    ['LinkedIn', 'Lalli Sree S · LinkedIn', profile.linkedin],
                  ].map(([k, v, href]) => (
                    <a
                      key={k}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-paper/20 bg-paper/[0.03] p-4 transition-colors hover:border-clay hover:bg-paper/[0.08]"
                    >
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-clay">{k}</p>
                        <p className="mt-1 text-sm text-paper">{v}</p>
                      </div>
                      <ArrowUpRight size={16} className="text-paper/50 group-hover:text-clay" />
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
