import { useEffect, useRef, useState } from 'react'

/* ------------------------------ icons ------------------------------ */

const stroke = (size) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
})

export function ArrowRight({ size = 16, className = '' }) {
  return (
    <svg {...stroke(size)} className={`icon ${className}`.trim()}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

export function ArrowLeft({ size = 16, className = '' }) {
  return (
    <svg {...stroke(size)} className={`icon ${className}`.trim()}>
      <path d="M19 12H5" />
      <path d="m11 18-6-6 6-6" />
    </svg>
  )
}

export function ChevronDown({ size = 16, className = '' }) {
  return (
    <svg {...stroke(size)} className={`icon ${className}`.trim()}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function Check({ size = 16, className = '' }) {
  return (
    <svg {...stroke(size)} className={`icon ${className}`.trim()}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export function CalendarIcon({ size = 16, className = '' }) {
  return (
    <svg {...stroke(size)} className={`icon ${className}`.trim()}>
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <path d="M8 2v4M16 2v4M3 10h18" />
    </svg>
  )
}

export function MapPinIcon({ size = 16, className = '' }) {
  return (
    <svg {...stroke(size)} className={`icon ${className}`.trim()}>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

export function UsersIcon({ size = 16, className = '' }) {
  return (
    <svg {...stroke(size)} className={`icon ${className}`.trim()}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

export function TrophyIcon({ size = 16, className = '' }) {
  return (
    <svg {...stroke(size)} className={`icon ${className}`.trim()}>
      <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" />
      <path d="M7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3" />
    </svg>
  )
}

export function BoltIcon({ size = 16, className = '' }) {
  return (
    <svg {...stroke(size)} className={`icon ${className}`.trim()}>
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
    </svg>
  )
}

export function MenuIcon({ open, size = 20 }) {
  return (
    <svg {...stroke(size)}>
      {open ? (
        <>
          <path d="M6 6l12 12" />
          <path d="M18 6 6 18" />
        </>
      ) : (
        <>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </>
      )}
    </svg>
  )
}

/* ------------------------------ motion ------------------------------ */

export function useCountUp(target, { duration = 1200, start = 0, delay = 250 } = {}) {
  const [value, setValue] = useState(start)
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) { setValue(target); return }
    let iv = 0
    let t0 = 0
    let started = false
    const begin = () => {
      if (started) return
      started = true
      t0 = Date.now()
      iv = setInterval(() => {
        const p = Math.min(1, (Date.now() - t0) / duration)
        const eased = 1 - Math.pow(1 - p, 3)
        setValue(Math.round(start + (target - start) * eased))
        if (p >= 1) clearInterval(iv)
      }, 16)
    }
    const kickoff = setTimeout(begin, delay)
    let observer
    if (el && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) begin() })
      }, { threshold: 0.15 })
      observer.observe(el)
    }
    return () => { clearTimeout(kickoff); clearInterval(iv); if (observer) observer.disconnect() }
  }, [target, duration, start, delay])
  return [value, ref]
}

export function CountUp({ to, suffix = '', prefix = '', pad = 0, className = '' }) {
  const [v, ref] = useCountUp(to)
  const text = pad > 0 ? String(v).padStart(pad, '0') : v.toLocaleString('en-US')
  return <span ref={ref} className={`count-num ${className}`.trim()}>{prefix}{text}{suffix}</span>
}

/* Live countdown to an ISO instant. */
function remaining(target) {
  const ms = Math.max(0, new Date(target).getTime() - Date.now())
  const total = Math.floor(ms / 1000)
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    mins: Math.floor((total % 3600) / 60),
    secs: total % 60,
    over: ms === 0,
  }
}

export function Countdown({ target, caption = 'Applications close in', className = '' }) {
  const [left, setLeft] = useState(() => remaining(target))
  useEffect(() => {
    const iv = setInterval(() => setLeft(remaining(target)), 1000)
    return () => clearInterval(iv)
  }, [target])
  const cells = [
    { v: left.days, l: 'days' },
    { v: left.hours, l: 'hrs' },
    { v: left.mins, l: 'min' },
    { v: left.secs, l: 'sec' },
  ]
  return (
    <div className={`countdown ${className}`.trim()} role="timer" aria-label={`${caption} ${left.days} days ${left.hours} hours ${left.mins} minutes`}>
      <p className="countdown-caption">{left.over ? 'Applications are closed' : caption}</p>
      <div className="countdown-grid">
        {cells.map((c) => (
          <div className="cd-cell" key={c.l}>
            <strong>{String(c.v).padStart(2, '0')}</strong>
            <span>{c.l}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* Reveal-on-scroll for every element with .reveal inside the given ref. */
export function useReveal(deps = []) {
  const ref = useRef(null)
  useEffect(() => {
    const nodes = ref.current ? Array.from(ref.current.querySelectorAll('.reveal')) : []
    const show = (node) => node.classList.add('is-visible')
    const inView = (node) => {
      const r = node.getBoundingClientRect()
      const vh = window.innerHeight || document.documentElement.clientHeight
      return r.top < vh * 0.92 && r.bottom > 0
    }
    // Anything already on screen must show itself, so a headless render never
    // leaves content at opacity 0.
    const pending = nodes.filter((node) => {
      if (inView(node)) { show(node); return false }
      return true
    })
    if (typeof IntersectionObserver === 'undefined' || !pending.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show(entry.target)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    pending.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return ref
}
