import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'motion/react'
import { ArrowDownRight, Download } from 'lucide-react'
import { profile } from '../data/content'
import { Mask, Btn, Label, useStage } from './ui'

const glyphs = [
  { g: '{ }', x: '8%', y: '18%', d: 18 },
  { g: '</>', x: '78%', y: '12%', d: -26 },
  { g: '( )', x: '88%', y: '58%', d: 22 },
  { g: '=>', x: '4%', y: '66%', d: -20 },
  { g: '[ ]', x: '60%', y: '80%', d: 30 },
  { g: ';', x: '40%', y: '8%', d: -16 },
]

const stack = ['MongoDB', 'Express.js', 'React (Vite)', 'Node.js', 'Tailwind CSS 4', 'JavaScript (ES6+)', 'MySQL', 'JWT']

const codeTabs = [
  {
    file: 'developer.js',
    lines: [
      { k: 'const ', v: 'developer = {' },
      { k: '  name: ', v: "'Lalli Sree S',", str: true },
      { k: '  role: ', v: "'MERN Stack Developer',", str: true },
      { k: '  base: ', v: "'Chennai, K.K. Nagar',", str: true },
      { k: '  seeking: ', v: 'true', bool: true },
      { k: '', v: '}' },
    ],
  },
  {
    file: 'stack.json',
    lines: [
      { k: '', v: '{' },
      { k: '  "web": ', v: '["React (Vite)", "Tailwind 4"],', str: true },
      { k: '  "backend": ', v: '["Node.js", "Express", "JWT"],', str: true },
      { k: '  "db": ', v: '["MongoDB", "MySQL"],', str: true },
      { k: '  "tools": ', v: '["VS Code", "Postman", "Git"]', str: true },
      { k: '', v: '}' },
    ],
  },
  {
    file: 'degree.js',
    lines: [
      { k: 'export const ', v: 'education = {' },
      { k: '  degree: ', v: "'B.Sc. Computer Science',", str: true },
      { k: '  college: ', v: "'Sacred Heart (Autonomous)',", str: true },
      { k: '  grad: ', v: '2026,', bool: true },
      { k: '  score: ', v: "'80.6%'", str: true },
      { k: '', v: '}' },
    ],
  },
]

function Glyph({ g, x, y, d, mx, my, i }) {
  const tx = useTransform(mx, (v) => v * d),
    ty = useTransform(my, (v) => v * d)
  return (
    <motion.span
      style={{ left: x, top: y, x: tx, y: ty }}
      className="pointer-events-none absolute font-mono text-2xl text-bark/45 sm:text-3xl"
      aria-hidden="true"
    >
      <span style={{ animation: `floaty ${6 + i}s ease-in-out ${i * 0.4}s infinite` }} className="inline-block">
        {g}
      </span>
    </motion.span>
  )
}

export default function Hero({ ready }) {
  const ref = useRef(null)
  const { navigateTo } = useStage()
  const [tab, setTab] = useState(0)
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 }),
    my = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 })
  const onMove = (e) => {
    mx.set(e.clientX / innerWidth - 0.5)
    my.set(e.clientY / innerHeight - 0.5)
  }
  const rx = useTransform(my, [-0.5, 0.5], [5, -5]),
    ry = useTransform(mx, [-0.5, 0.5], [-6, 6])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 120])

  const activeTab = codeTabs[tab]

  return (
    <section id="home" ref={ref} onMouseMove={onMove} className="grain relative flex min-h-screen flex-col justify-between overflow-hidden pt-24">
      {glyphs.map((g, i) => (
        <Glyph key={g.g} {...g} i={i} mx={mx} my={my} />
      ))}

      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ delay: 0.35 }}
          className="flex flex-wrap items-center justify-between gap-3"
        >
          <Label className="flex items-center gap-2.5">
            <span className="size-2 rounded-full bg-clay" style={{ animation: 'pulse-dot 1.6s infinite' }} />
            Available for opportunities
          </Label>
          <Label className="text-bark">{profile.location} — IN</Label>
        </motion.div>

        <motion.h1 style={{ y: titleY }} className="mt-6 font-serif text-[25vw] leading-[0.82] tracking-[-0.03em] sm:text-[19vw] lg:text-[16.5vw]">
          <Mask text="LALLI" ready={ready} delay={0.15} className="block" />
          <span className="flex items-end gap-4 sm:gap-8">
            <Mask text="SREE S" ready={ready} delay={0.35} className="italic text-clay" />
            <span className="mb-[3vw] hidden max-w-[15rem] font-sans text-sm italic leading-snug tracking-normal text-bark sm:block">
              Click any chapter above to explore my resume in motion.
            </span>
          </span>
        </motion.h1>
      </div>

      <div className="relative mx-auto grid w-full max-w-[1600px] items-end gap-10 px-5 py-10 sm:px-10 lg:grid-cols-[1fr_auto]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 20 }}
            transition={{ delay: 0.7 }}
            className="font-serif text-3xl italic sm:hidden"
          >
            Building Digital Experiences Through Code.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 20 }}
            transition={{ delay: 0.8 }}
            className="mt-4 font-mono text-sm tracking-[0.28em] sm:mt-0"
          >
            {profile.title}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 20 }}
            transition={{ delay: 0.9 }}
            className="mt-7 flex flex-wrap gap-4"
          >
            <Btn onClick={() => navigateTo('projects')}>
              Explore Projects <ArrowDownRight size={17} />
            </Btn>
            <Btn onClick={() => navigateTo('about')} variant="ghost">
              Read Summary
            </Btn>
            <Btn href={profile.resume} download variant="ghost">
              <Download size={16} /> Resume PDF
            </Btn>
          </motion.div>
        </div>

        {/* Click-Interactive Code Inspector Card */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 36 }}
          transition={{ delay: 1.0, duration: 0.9 }}
          style={{ perspective: 800 }}
          className="hidden lg:block"
        >
          <motion.div
            style={{ rotateX: rx, rotateY: ry }}
            className="w-[26rem] border border-ink/80 bg-ink p-5 font-mono text-[12.5px] leading-7 text-sand shadow-[10px_10px_0_0_#d4622a]"
          >
            <div className="mb-3 flex items-center justify-between gap-2 border-b border-paper/10 pb-2.5">
              <div className="flex items-center gap-1.5">
                {codeTabs.map((t, idx) => (
                  <button
                    key={t.file}
                    type="button"
                    onClick={() => setTab(idx)}
                    className={`rounded px-2 py-0.5 text-[11px] transition-colors ${
                      tab === idx ? 'bg-clay text-white' : 'text-sand/55 hover:text-paper'
                    }`}
                  >
                    {t.file}
                  </button>
                ))}
              </div>
              <span className="text-[10px] uppercase tracking-wider text-sand/40">Click tab</span>
            </div>

            {activeTab.lines.map((line, i) => (
              <p key={i} className="whitespace-pre">
                <span className="text-clay">{line.k}</span>
                <span className={line.str ? 'text-paper' : line.bool ? 'text-clay' : 'text-sand'}>{line.v}</span>
                {i === activeTab.lines.length - 1 && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-clay"
                  />
                )}
              </p>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div className="relative overflow-hidden border-y border-ink/20 bg-ink py-4 text-paper" aria-hidden="true">
        <div className="marquee flex w-max gap-10 font-serif text-3xl italic">
          {[...stack, ...stack, ...stack, ...stack].map((s, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap">
              {s}
              <span className="text-clay">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
