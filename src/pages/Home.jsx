import { PAGES, specials, mlhLogoUrl, applicationsCloseAt } from '../data'
import { ArrowRight, BoltIcon, CalendarIcon, Countdown, CountUp, MapPinIcon, TrophyIcon, UsersIcon } from '../ui'

const SPECIAL_ICONS = [UsersIcon, TrophyIcon, BoltIcon]
const WORDMARK = "HackS'US"

/* Home — the front door: hero, the weekend statement, highlights, and a card per section page. */
export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-fx" aria-hidden="true" />
        <div className="hero-inner">
          <p className="hero-kicker">Rajagiri · Kochi · 30–31 Jan 2027</p>
          <h1 className="hero-wordmark" aria-label="HackS'US">
            {WORDMARK.split('').map((ch, i) => (
              <span key={i} className="wm-letter" style={{ '--i': i }} aria-hidden="true">{ch}</span>
            ))}
          </h1>
          <p className="hero-edition"><span>Edition</span><strong>VI</strong><span>2027</span></p>
          <p className="hero-tagline">Build what&apos;s different — a free, 24-hour hackathon where one open track beats a hundred safe ideas.</p>

          <ul className="hero-meta">
            <li><CalendarIcon /> 30–31 January 2027</li>
            <li><MapPinIcon /> Rajagiri School of Engineering &amp; Technology, Kochi</li>
          </ul>

          <p className="hero-pill">Applications open · Free to enter</p>
          <div className="hero-actions">
            <a className="btn btn--primary" href="#/apply">Apply to build <ArrowRight /></a>
          </div>

          <div className="hero-prize">
            <span>Total prize pool</span>
            <strong>₹80,000</strong>
          </div>

          <div className="hero-stats" aria-label="Event highlights">
            <div className="hero-stat" style={{ '--i': 0 }}><span className="stat-index" aria-hidden="true">STAT_01</span><strong><CountUp to={24} suffix="h" /></strong><span>In person</span></div>
            <div className="hero-stat" style={{ '--i': 1 }}><span className="stat-index" aria-hidden="true">STAT_02</span><strong><CountUp to={1} /></strong><span>Open track</span></div>
            <div className="hero-stat" style={{ '--i': 2 }}><span className="stat-index" aria-hidden="true">STAT_03</span><strong><CountUp to={80000} prefix="₹" /></strong><span>Cash prizes</span></div>
            <div className="hero-stat" style={{ '--i': 3 }}><span className="stat-index" aria-hidden="true">STAT_04</span><strong><CountUp to={200} /></strong><span>Hackers</span></div>
          </div>
        </div>
      </section>

      <section className="statement" id="season">
        <div className="statement-inner">
          <div className="statement-copy reveal">
            <p className="eyebrow">01 · The weekend</p>
            <h2>24 hours.<br /><span className="accent-word">Infinite</span><br />possibilities.</h2>
            <p>HackS&apos;US VI is not another hackathon—it&apos;s a 24-hour journey into the unknown. Where brilliant minds collide, ideas ignite, and the impossible becomes the first version by Sunday lunch.</p>
            <p>Whether you&apos;re a seasoned developer, a creative designer, or a curious beginner, Edition VI welcomes all who dare to push boundaries and challenge the accepted way of building.</p>
            <div className="statement-facts">
              <div><strong>VI</strong><span>Edition</span></div>
              <div><strong>2–4</strong><span>Team size</span></div>
              <div><strong>MLH</strong><span>Member event</span></div>
            </div>
            <a className="text-link" href="#/story">Read the story <ArrowRight /></a>
          </div>

          <aside className="console reveal" aria-label="Event console">
            <div className="console-bar">
              <span className="console-id"><span className="console-mark">H6</span> system.status</span>
              <span className="console-status"><span className="status-dot" aria-hidden="true" /> Live</span>
            </div>
            <div className="console-body">
              <ul className="console-log" aria-hidden="true">
                <li>Initializing HackS&apos;US v6.0...</li>
                <li>Loading Build Different track...</li>
                <li>Connecting 200 minds...</li>
                <li>Innovation protocols: <b>ACTIVE</b></li>
              </ul>
              <Countdown target={applicationsCloseAt} />
              <dl className="console-grid">
                <div><dt>Format</dt><dd>In-person · 24 hours</dd></div>
                <div><dt>Venue</dt><dd>Rajagiri · Kochi</dd></div>
                <div><dt>Teams</dt><dd>2–4 hackers</dd></div>
                <div><dt>Entry</dt><dd>Free · by application</dd></div>
              </dl>
              <div className="console-track">
                <div className="console-track-head"><span>Track 01</span><span>Build Different</span></div>
                <div className="meter" aria-hidden="true"><span /></div>
              </div>
              <div className="console-signal">
                <svg viewBox="0 0 320 40" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 24 L18 24 L24 10 L30 34 L36 18 L42 24 L70 24 L76 16 L82 30 L88 24 L130 24 L136 8 L142 32 L148 20 L154 24 L200 24 L206 14 L212 28 L218 24 L260 24 L266 18 L272 26 L278 24 L320 24" />
                </svg>
                <span>Signal · 30–31 Jan · ready for deployment</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="special reveal">
        <div className="special-inner">
          <div className="sec-head">
            <div>
              <p className="eyebrow">02 · The details</p>
              <h2>More than a <span className="accent-word">weekend</span></h2>
            </div>
            <p className="heading-aside">Mentors, a cash pool and companies scouting the floor — all inside the 24 hours, all included.</p>
          </div>
          <div className="special-grid reveal reveal--stagger">
            {specials.map((s, i) => {
              const Icon = SPECIAL_ICONS[i % SPECIAL_ICONS.length]
              return (
                <article className="special-card" key={s.kicker}>
                  <span className="card-icon" aria-hidden="true"><Icon size={18} /></span>
                  <span className="card-kicker">{s.kicker}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="explore reveal" id="explore">
        <div className="explore-inner">
          <div className="sec-head sec-head--center">
            <div>
              <p className="eyebrow">03 · Choose your path</p>
              <h2>The site, <span className="accent-word">section by section</span></h2>
            </div>
            <p className="heading-aside">Everything we promised MLH in the proposal, published as its own page — the story, the theme, the full schedule, prizes, venue, answers and the application.</p>
          </div>
          <div className="launcher-grid reveal reveal--stagger">
            {PAGES.map((p, i) => (
              <a className={`launcher-card${p.route === 'apply' ? ' launcher-card--wide' : ''}`} href={`#/${p.route}`} key={p.route}>
                <span className="launcher-index">Page_{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.label}</h3>
                <p>{p.blurb}</p>
                <span className="launcher-go">Open page <ArrowRight /></span>
              </a>
            ))}
          </div>
          <div className="explore-foot">
            <div className="partner-card partner-card--mlh">
              <span className="card-kicker">Official member event</span>
              <img src={mlhLogoUrl} alt="Major League Hacking" />
            </div>
            <a className="btn btn--primary" href="#/apply">Apply to build <ArrowRight /></a>
          </div>
        </div>
      </section>

      <section className="closing reveal">
        <div className="closing-inner">
          <p className="eyebrow">Time is running out</p>
          <h2>Applications close <span className="accent-word">31 December</span></h2>
          <p className="closing-sub">Free to enter · Rajagiri, Kochi · 30–31 Jan 2027</p>
          <a className="btn btn--primary" href="#/apply">Apply to build <ArrowRight /></a>
          <p className="closing-note"><BoltIcon size={14} /> Limited spots available · Teams of 2–4</p>
        </div>
      </section>
    </>
  )
}
