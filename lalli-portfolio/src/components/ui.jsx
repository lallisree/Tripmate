import { createContext, useContext, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

const ease = [0.76, 0, 0.24, 1]

export const StageContext = createContext({
  mode: 'deck',
  active: 'home',
  navigateTo: () => {},
})

export const useStage = () => useContext(StageContext)

// Masked word-by-word reveal. Plays immediately in Deck mode or when `ready` is passed; uses scroll reveal in Full mode.
export const Mask = ({ text, className = '', delay = 0, ready, as: Tag = 'span' }) => {
  const { mode } = useStage()
  const useImmediate = ready !== undefined || mode === 'deck'
  const shouldPlay = ready === undefined ? true : ready
  const trig = useImmediate
    ? { animate: { y: shouldPlay ? 0 : '115%' } }
    : { whileInView: { y: 0 }, viewport: { once: true, amount: 0.1 } }

  return (
    <Tag className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom" aria-hidden="true">
          <motion.span
            className="inline-block pr-[0.22em]"
            initial={{ y: '115%' }}
            {...trig}
            transition={{ duration: 0.85, delay: delay + i * 0.06, ease }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export const Reveal = ({ children, delay = 0, y = 26, className = '' }) => {
  const { mode } = useStage()
  const trig =
    mode === 'deck'
      ? { animate: { opacity: 1, y: 0 } }
      : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.1 } }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      {...trig}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export const Label = ({ children, className = '' }) => (
  <p className={`font-mono text-xs uppercase tracking-[0.18em] ${className}`}>{children}</p>
)

export function Magnetic({ children, strength = 0.25 }) {
  const ref = useRef(null)
  const x = useMotionValue(0),
    y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16 }),
    sy = useSpring(y, { stiffness: 220, damping: 16 })
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * strength)
    y.set((e.clientY - r.top - r.height / 2) * strength)
  }
  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={move}
      onMouseLeave={() => {
        x.set(0)
        y.set(0)
      }}
      className="inline-block"
    >
      {children}
    </motion.div>
  )
}

// Button supporting both anchor links and click handlers.
export const Btn = ({ href, onClick, children, variant = 'solid', dark, className = '', ...p }) => {
  const solid = variant === 'solid'
  const base = solid
    ? dark
      ? 'bg-paper text-ink'
      : 'bg-ink text-paper'
    : dark
      ? 'border border-paper/40 text-paper'
      : 'border border-ink/40 text-ink'
  const cls = `group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full px-7 py-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay ${base} ${className}`
  const inner = (
    <>
      <span
        className="absolute inset-0 translate-y-full rounded-[50%_50%_0_0] bg-clay transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:rounded-none"
        aria-hidden="true"
      />
      <span className="relative z-10 flex items-center gap-2.5 transition-colors duration-300 group-hover:text-white">
        {children}
      </span>
    </>
  )
  return (
    <Magnetic>
      {href ? (
        <a href={href} onClick={onClick} {...p} className={cls}>
          {inner}
        </a>
      ) : (
        <button type="button" onClick={onClick} {...p} className={cls}>
          {inner}
        </button>
      )}
    </Magnetic>
  )
}

export const GithubIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.08 3.29 9.38 7.86 10.9.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.34.95.1-.74.4-1.24.72-1.53-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
  </svg>
)

export const LinkedinIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
)
