import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react'
import { profile } from '../data/content'

export function Cursor() {
  const [on, setOn] = useState(false),
    [mode, setMode] = useState({ big: false, text: '' })
  const x = useMotionValue(-100),
    y = useMotionValue(-100)
  const dx = useSpring(x, { stiffness: 600, damping: 40 }),
    dy = useSpring(y, { stiffness: 600, damping: 40 })
  const rx = useSpring(x, { stiffness: 140, damping: 20 }),
    ry = useSpring(y, { stiffness: 140, damping: 20 })

  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return
    setOn(true)
    document.documentElement.classList.add('has-cursor')
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = e.target.closest?.('[data-cursor]')
      setMode({
        big: !!e.target.closest?.('a,button,input,textarea,[data-cursor]'),
        text: t?.dataset.cursor || '',
      })
    }
    addEventListener('mousemove', move)
    return () => {
      removeEventListener('mousemove', move)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [x, y])

  if (!on) return null
  return (
    <>
      <motion.div
        style={{ x: dx, y: dy, translateX: '-50%', translateY: '-50%' }}
        className="pointer-events-none fixed left-0 top-0 z-[120] size-1.5 rounded-full bg-white mix-blend-difference"
      />
      <motion.div
        style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: mode.text ? 84 : mode.big ? 52 : 28, height: mode.text ? 84 : mode.big ? 52 : 28 }}
        className="pointer-events-none fixed left-0 top-0 z-[119] grid place-items-center rounded-full border border-clay bg-clay/10 font-mono text-[10px] uppercase tracking-widest text-clay backdrop-blur-[2px]"
      >
        {mode.text}
      </motion.div>
    </>
  )
}

export function Loader({ done }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const t = setInterval(() => {
      setN((v) => {
        if (v >= 100) {
          clearInterval(t)
          setTimeout(done, 180)
          return 100
        }
        return v + 5
      })
    }, 24)
    return () => clearInterval(t)
  }, [done])

  return (
    <motion.div
      exit={{ y: '-100%' }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[200] flex flex-col justify-between bg-ink p-6 text-paper sm:p-10"
    >
      <div className="flex justify-between font-mono text-xs uppercase tracking-[0.2em] text-paper/60">
        <span>Portfolio</span>
        <span>{profile.location}</span>
      </div>
      <div className="flex items-end justify-between">
        <p className="font-serif text-4xl italic sm:text-6xl">
          {profile.displayName}
          <span className="text-clay">.</span>
        </p>
        <p className="font-serif text-[22vw] leading-[0.8] sm:text-[14vw]">{String(n).padStart(2, '0')}</p>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1 bg-paper/10">
        <div className="h-full bg-clay transition-[width] duration-75" style={{ width: `${n}%` }} />
      </div>
    </motion.div>
  )
}

export { AnimatePresence }
