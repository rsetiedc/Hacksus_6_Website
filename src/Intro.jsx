import { useEffect, useRef, useState } from 'react'

/* Intro — full-screen boot sequence on first load, modeled on the edition-III site:
   blank dark screen → the triangle logo assembles from shards → glow → overlay fades
   while the page mounts underneath and the hero plays its entrance. */

const SHARDS = [
  { band: '0% 0%, 100% 0%, 100% 17%, 0% 19%', dx: '-70px', rot: '-14deg', d: '0s' },
  { band: '0% 17%, 100% 15%, 100% 34%, 0% 36%', dx: '80px', rot: '10deg', d: '.12s' },
  { band: '0% 34%, 100% 32%, 100% 51%, 0% 53%', dx: '-90px', rot: '-8deg', d: '.24s' },
  { band: '0% 51%, 100% 49%, 100% 68%, 0% 70%', dx: '70px', rot: '12deg', d: '.36s' },
  { band: '0% 68%, 100% 66%, 100% 85%, 0% 87%', dx: '-60px', rot: '-10deg', d: '.48s' },
  { band: '0% 85%, 100% 83%, 100% 100%, 0% 100%', dx: '90px', rot: '9deg', d: '.6s' },
]

const REVEAL_AT = 2050 // page mounts + overlay starts fading
const GONE_AT = 2650 // overlay unmounts

export function Intro({ onReveal, onGone }) {
  const [leaving, setLeaving] = useState(false)
  const timers = useRef([])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      onReveal()
      onGone()
      return
    }
    document.documentElement.classList.add('intro-lock')
    timers.current.push(
      setTimeout(() => {
        setLeaving(true)
        onReveal()
      }, REVEAL_AT),
      setTimeout(() => {
        document.documentElement.classList.remove('intro-lock')
        onGone()
      }, GONE_AT),
    )
    return () => {
      timers.current.forEach(clearTimeout)
      document.documentElement.classList.remove('intro-lock')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className={`intro ${leaving ? 'is-leaving' : ''}`} aria-hidden="true">
      <div className="intro-glow" />
      <div className="intro-mark">
        {SHARDS.map((s, i) => (
          <div
            key={i}
            className="intro-shard"
            style={{
              clipPath: `polygon(${s.band})`,
              '--dx': s.dx,
              '--rot': s.rot,
              '--d': s.d,
              backgroundImage: `url(${import.meta.env.BASE_URL}hacksus-logo.webp)`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
