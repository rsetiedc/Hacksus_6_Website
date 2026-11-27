import { PageShell } from '../layout'
import { ArrowRight, CountUp } from '../ui'
import { eventFacts, tracks, preEvents, scheduleDays, editionFacts } from '../data'

/* Story — who runs HackS'US, what Edition V proved, Edition VI at a glance. */
export function StoryPage() {
  return (
    <PageShell route="story">
      <div className="story-cols reveal reveal--stagger">
        <p>Not a pitch deck. Not a buzzword salad. A real person, a real friction, and a small crew stubborn enough to make the first version.</p>
        <p>HackS&apos;US is where builders spend 24 hours proving that the accepted way of doing things is not the only way. Come with an idea or come empty-handed — leave with a prototype, a new point of view, and collaborators you&apos;ll text at 2am.</p>
        <p>This is not a hackathon about competing inside the current system. It&apos;s about asking who gets to redraw the system at all — and then shipping the first version by Sunday lunch.</p>
        <p>HackS&apos;US is run by RSET IEDC and IIC RSET at Rajagiri School of Engineering &amp; Technology, Kochi. Edition VI is built to MLH Member Event standards: free entry, one venue, 24 hours, teams of up to four, the MLH Code of Conduct and Devpost.</p>
        <p>Edition V last March drew <strong><CountUp to={editionFacts.registrations} /> registrations and <CountUp to={editionFacts.checkIns} /> check-ins (<CountUp to={editionFacts.checkInRate} suffix="%" />)</strong> at a paid event. Edition VI is free, so we plan for about half of registrants skipping and build the funnel around that.</p>
        <p>Venue permission and funding run on dated go/no-go checks. If either slips, we say so that day and move to a fallback weekend in late February.</p>
      </div>

      <h3 className="block-title">HackS&apos;US VI at a glance</h3>
      <div className="glance reveal reveal--stagger" aria-label="HackS'US VI at a glance">
        {eventFacts.map((f) => (
          <div className="glance-item" key={f.label}>
            <span>{f.label}</span>
            <strong>{f.value}</strong>
          </div>
        ))}
      </div>

      <div className="block-actions">
        <a className="btn btn--primary" href="#/apply">Apply to build <ArrowRight /></a>
        <a className="btn btn--ghost" href="#/theme">Read the theme</a>
      </div>
    </PageShell>
  )
}

/* Theme — one open track, how Build Different works in practice, pre-events. */
export function ThemePage() {
  return (
    <PageShell route="theme" tone="raise">
      <div className="track-grid reveal reveal--stagger">
        {tracks.map((t) => (
          <a className="track-card" href="#/apply" key={t.code}>
            <div className="track-top">
              <span className="track-code">{t.code}</span>
              <span className="track-arrow"><ArrowRight /></span>
            </div>
            <h3>{t.name}</h3>
            <p>{t.detail}</p>
          </a>
        ))}
      </div>

      <div className="note-card reveal">
        <p className="eyebrow">Build Different, in practice</p>
        <p>Teams may use any stack and any tools, and generative AI and LLMs are allowed. Judging rewards unconventional, well-reasoned backends — Google Sheets as a database, custom TCP socket handlers, chained automation tools. Any stack can score full marks, including standard backends like Supabase or Firebase, because what wins is how deliberately a backend is chosen, engineered and explained, not how exotic it is.</p>
      </div>

      <div className="pre-events">
        <div className="sub-head">
          <h3>Pre-events</h3>
          <p>Optional and open to all. Attending gives no advantage in selection, and no code from them may be reused at the main event. Partner companies scout talent at the expo, and may offer internships or placement interviews to the right candidates.</p>
        </div>
        <div className="special-grid special-grid--two reveal reveal--stagger">
          {preEvents.map((p) => (
            <article className="special-card" key={p.title}>
              <span className="card-kicker">{p.when}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="block-actions">
        <a className="btn btn--primary" href="#/schedule">See the weekend <ArrowRight /></a>
      </div>
    </PageShell>
  )
}

/* Schedule — the full hour-by-hour program, both days. */
export function SchedulePage() {
  return (
    <PageShell route="schedule">
      <div className="sched-days reveal reveal--stagger">
        {scheduleDays.map((day) => (
          <div className="sched-block" key={day.name}>
            <h3 className="sched-day-name">{day.name}</h3>
            <div className="schedule reveal reveal--rows">
              {day.rows.map((row, i) => (
                <div className={`schedule-row${row.key ? ' is-key' : ''}`} key={`${row.time}-${i}`}>
                  <span className="schedule-time">{row.time}</span>
                  <div className="schedule-body">
                    <h3>{row.label}</h3>
                    <p>{row.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="note-card reveal">
        <p className="eyebrow">Six meals, all free</p>
        <p>Saturday lunch, dinner and the midnight snack, then Sunday breakfast and lunch, with snacks and water all night. Check-in starts at 09:30, so the first meal is Saturday lunch. Times may still shift as the event approaches; the final program is shared with confirmed hackers before check-in.</p>
      </div>

      <div className="block-actions">
        <a className="btn btn--primary" href="#/prizes">Prizes and judging <ArrowRight /></a>
      </div>
    </PageShell>
  )
}
