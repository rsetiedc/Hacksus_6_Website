import { useEffect, useState } from 'react'
import { PAGES, mlhTrustBadgeHref, mlhTrustBadgeUrl, mlhCodeOfConductUrl, mlhPrivacyPolicyUrl, discordUrl, contactEmail } from './data'
import { ArrowRight, MenuIcon, useReveal } from './ui'

const NAV = [
  ...PAGES.filter((p) => p.route !== 'apply'),
]

export function SiteLayout({ route, children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const revealRef = useReveal([route])
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    closeMenu()
    const page = PAGES.find((p) => p.route === route)
    document.title = page
      ? `HackS'US VI — ${page.label} · Rajagiri, Kochi`
      : 'HackS\'US VI · Build what\'s different — Rajagiri, Kochi'
  }, [route])

  return (
    <div className="site-shell" ref={revealRef}>
      <div className="bg-scene" aria-hidden="true">
        <span className="bg-blob bg-blob--a" />
        <span className="bg-blob bg-blob--b" />
        <span className="bg-blob bg-blob--c" />
        <span className="bg-mesh" />
        <span className="bg-beam bg-beam--a" />
        <span className="bg-beam bg-beam--b" />
      </div>

      <a className="skip-link" href="#page-main">Skip to content</a>
      <a
        id="mlh-trust-badge"
        className="mlh-trust-badge"
        href={mlhTrustBadgeHref}
        target="_blank"
        rel="noreferrer"
      >
        <img src={mlhTrustBadgeUrl} alt="Major League Hacking 2027 Hackathon Season" />
      </a>

      <header className="site-header">
        <a className="brand" href="#/" onClick={closeMenu} aria-label="HackS'US VI home">
          <span className="brand-mark">H6</span>
          <span className="brand-name">HackS&apos;US</span>
        </a>
        <nav id="main-navigation" aria-label="Main navigation" className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
          {NAV.map((p) => (
            <a key={p.route} href={`#/${p.route}`} className={route === p.route ? 'is-active' : ''} onClick={closeMenu}>{p.label}</a>
          ))}
          <a className="nav-apply" href="#/apply" onClick={closeMenu}>Apply to build <ArrowRight /></a>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-controls="main-navigation" aria-expanded={menuOpen}>
          <MenuIcon open={menuOpen} />
        </button>
      </header>

      <main id="page-main">{children}</main>


      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-top">
            <a className="brand" href="#/"><span className="brand-mark">H6</span><span className="brand-name">HackS&apos;US</span></a>
            <nav className="footer-links" aria-label="Footer navigation">
              {NAV.map((p) => <a key={p.route} href={`#/${p.route}`}>{p.label}</a>)}
              <a href="#/apply">Apply</a>
            </nav>
          </div>
          <div className="footer-contact">
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            <a href={discordUrl} target="_blank" rel="noreferrer">Discord <ArrowRight /></a>
          </div>
          <p className="footer-word">Build different</p>
          <p className="footer-notice">
            By attending HackS&apos;US you consent to being photographed and recorded. Photos and video from the event may be published by the organizers and Major League Hacking for promotional purposes. Read the <a href={mlhCodeOfConductUrl} target="_blank" rel="noreferrer">MLH Code of Conduct</a> and <a href={mlhPrivacyPolicyUrl} target="_blank" rel="noreferrer">Privacy Policy</a>.
          </p>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} HackS&apos;US · Made for the makers</span>
            <span><a href={mlhCodeOfConductUrl} target="_blank" rel="noreferrer">MLH Code of Conduct</a> · <a href={`mailto:${contactEmail}`}>Organizer support</a></span>
          </div>
        </div>
      </footer>
    </div>
  )
}

/* Page shell — one routed section, with its own header band and pager. */
export function PageShell({ route, children, tone = 'base' }) {
  const page = PAGES.find((p) => p.route === route)
  const idx = PAGES.findIndex((p) => p.route === route)
  const prev = idx > 0 ? PAGES[idx - 1] : null
  const next = idx < PAGES.length - 1 ? PAGES[idx + 1] : null
  if (!page) return null

  return (
    <div className={`page page--${tone}`}>
      <div className="page-inner">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href="#/">Home</a>
          <span aria-hidden="true">/</span>
          <span>{page.label}</span>
        </nav>

        <header className="page-head reveal">
          <p className="eyebrow">{page.kicker}</p>
          <h2 className="page-title">{splitTitle(page.title)}</h2>
          <p className="page-blurb">{page.blurb}</p>
        </header>

        <div className="page-body">{children}</div>

        <nav className="pager" aria-label="Page navigation">
          {prev
            ? <a className="pager-link" href={`#/${prev.route}`}><span>Previous</span><strong>{prev.label}</strong></a>
            : <a className="pager-link" href="#/"><span>Home</span><strong>HackS&apos;US VI</strong></a>}
          {next
            ? <a className="pager-link pager-link--next" href={`#/${next.route}`}><span>Next</span><strong>{next.label}</strong></a>
            : <a className="pager-link pager-link--next" href="#/"><span>Done</span><strong>Back to home</strong></a>}
        </nav>
      </div>
    </div>
  )
}

/* Break long titles onto a second line at the sentence seam. */
function splitTitle(title) {
  const parts = title.split(' ')
  if (parts.length < 6) {
    const last = parts.pop()
    return (
      <>
        {parts.length ? `${parts.join(' ')} ` : ''}
        <span className="accent-word">{last}</span>
      </>
    )
  }
  let best = Math.floor(parts.length / 2)
  for (let i = 1; i < parts.length; i += 1) {
    if (/[.!?]$/.test(parts[i - 1])) { best = i; break }
  }
  return (
    <>
      {parts.slice(0, best).join(' ')}
      <br />
      <span className="accent-word">{parts.slice(best).join(' ')}</span>
    </>
  )
}
