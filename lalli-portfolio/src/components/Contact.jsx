import { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { profile } from '../data/content'
import { Label, Mask, Reveal, GithubIcon, LinkedinIcon } from './ui'

const input =
  'w-full border-0 border-b border-paper/30 bg-transparent py-3 text-lg text-paper placeholder-paper/30 outline-none transition-colors focus:border-clay'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState('')

  const copyText = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(label)
      setTimeout(() => setCopied(''), 1800)
    } catch {
      setCopied('')
    }
  }

  // Opens the visitor's email app with the message pre-filled.
  const submit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = `${f.get('message')}\n\n— ${f.get('name')} (${f.get('email')})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(f.get('subject'))}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const links = [
    { k: 'Email', v: profile.email, href: `mailto:${profile.email}`, copy: profile.email },
    { k: 'Phone', v: profile.phone, href: `tel:${profile.phone}`, copy: profile.phone },
    { k: 'GitHub', v: profile.githubHandle, href: profile.github },
    { k: 'LinkedIn', v: 'Lalli Sree S', href: profile.linkedin },
  ]

  return (
    <section id="contact" className="relative min-h-screen bg-ink pt-28 text-paper sm:pt-36">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-10">
        <Label className="mb-8 text-clay">06 — Contact</Label>
        <h2 className="font-serif text-[13vw] leading-[0.9] tracking-[-0.02em] sm:text-[9vw]">
          <Mask text="LET'S BUILD" />
          <br />
          <Mask text="SOMETHING" />
          <br />
          <Mask text="AMAZING" className="italic text-clay" delay={0.1} /> <Mask text="TOGETHER." delay={0.2} />
        </h2>

        <div className="mt-16 grid gap-16 lg:grid-cols-2">
          <ul className="border-t border-paper/20">
            {links.map((item) => (
              <li key={item.k} className="flex items-center justify-between gap-4 border-b border-paper/20 py-5">
                <a
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="group flex flex-1 items-center justify-between gap-3 transition-colors hover:text-clay"
                >
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-paper/50">{item.k}</span>
                  <span className="flex items-center gap-2 break-all font-serif text-2xl sm:text-3xl">
                    {item.v}
                    <ArrowUpRight className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" size={20} />
                  </span>
                </a>
                {item.copy && (
                  <button
                    type="button"
                    onClick={() => copyText(item.k, item.copy)}
                    aria-label={`Copy ${item.k}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-paper/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-paper/70 transition-colors hover:border-clay hover:text-clay"
                  >
                    {copied === item.k ? <Check size={12} className="text-clay" /> : <Copy size={12} />}
                    <span>{copied === item.k ? 'Copied' : 'Copy'}</span>
                  </button>
                )}
              </li>
            ))}
            <li className="flex flex-wrap items-center gap-4 py-6 text-paper/70">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-clay">
                <GithubIcon className="size-5" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-clay">
                <LinkedinIcon className="size-5" />
              </a>
              <span className="font-mono text-xs uppercase tracking-widest">{profile.location}</span>
            </li>
          </ul>

          <Reveal>
            <form onSubmit={submit} className="space-y-7">
              <div className="grid gap-7 sm:grid-cols-2">
                <label className="block">
                  <span className="font-mono text-xs uppercase tracking-widest text-paper/50">Name</span>
                  <input required name="name" autoComplete="name" className={input} placeholder="Your name" />
                </label>
                <label className="block">
                  <span className="font-mono text-xs uppercase tracking-widest text-paper/50">Email</span>
                  <input required type="email" name="email" autoComplete="email" className={input} placeholder="you@example.com" />
                </label>
              </div>
              <label className="block">
                <span className="font-mono text-xs uppercase tracking-widest text-paper/50">Subject</span>
                <input required name="subject" className={input} placeholder="What's this about?" />
              </label>
              <label className="block">
                <span className="font-mono text-xs uppercase tracking-widest text-paper/50">Message</span>
                <textarea required name="message" rows="4" className={`${input} resize-none`} placeholder="Tell me about your project or opportunity..." />
              </label>
              <button
                type="submit"
                className="group inline-flex items-center gap-3 rounded-full bg-clay px-8 py-4 font-medium text-white transition-transform hover:scale-[1.03]"
              >
                Send via email app <ArrowUpRight size={18} />
              </button>
              <p className="text-xs text-paper/45" role="status">
                {sent
                  ? 'Your email app should open with the message ready to send.'
                  : 'This form opens your email app with the message pre-filled (no server involved).'}
              </p>
            </form>
          </Reveal>
        </div>
      </div>

      <p className="mt-20 select-none overflow-hidden whitespace-nowrap text-center font-serif text-[20vw] italic leading-[0.8] text-paper/[0.06]" aria-hidden="true">
        {profile.displayName}
      </p>
      <footer className="flex flex-wrap justify-between gap-2 border-t border-paper/15 px-5 py-6 font-mono text-[11px] uppercase tracking-widest text-paper/45 sm:px-10">
        <span>© {new Date().getFullYear()} {profile.displayName}</span>
        <span>{profile.location} · React · Vite · Tailwind</span>
      </footer>
    </section>
  )
}
