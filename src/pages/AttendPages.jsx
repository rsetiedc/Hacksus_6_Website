import { useState } from 'react'
import { PageShell } from '../layout'
import { ArrowRight, Check, ChevronDown, Countdown } from '../ui'
import {
  prizes, judging, submissionChecks, mlhLogoUrl, contactEmail,
  mapUrl, discordUrl, faqs, mlhCodeOfConductUrl,
  applicationIncludes, keyDates, admissionRules, diversityGoals,
  mlhPrivacyPolicyUrl, mlhContestTermsUrl, applicationsCloseAt,
} from '../data'

/* Prizes — the cash pool, the rubric, the submission, the partners. */
export function PrizesPage() {
  return (
    <PageShell route="prizes" tone="raise">
      <div className="pool reveal">
        <div className="pool-head">
          <div>
            <p className="eyebrow">Prize pool</p>
            <strong>₹80,000</strong>
          </div>
          <span className="pool-meta">One cash prize per team</span>
        </div>
        <div
          className="pool-bar"
          role="img"
          aria-label="The ₹80,000 pool split into five prizes: ₹35,000, ₹25,000, ₹10,000, ₹5,000 and ₹5,000"
        >
          {prizes.map((p, i) => (
            <span key={p.note} className={`pool-seg pool-seg--${i + 1}`} style={{ flexGrow: p.value }} />
          ))}
        </div>
        <ul className="pool-legend">
          {prizes.map((p, i) => (
            <li key={p.note}>
              <span className={`pool-swatch pool-swatch--${i + 1}`} aria-hidden="true" />
              <span className="pool-label">{p.kicker}<small>{p.note}</small></span>
              <span className="pool-value">{p.title}</span>
            </li>
          ))}
        </ul>
      </div>

      <h3 className="block-title">How the winner is chosen</h3>
      <div className="judging-grid reveal reveal--stagger">
        {judging.map((j) => (
          <div className="judging-col" key={j.n}>
            <span className="judging-num">{j.n}</span>
            <h3>{j.title}</h3>
            <p>{j.body}</p>
          </div>
        ))}
      </div>

      <div className="note-card reveal">
        <p className="eyebrow">What you hand in on Devpost</p>
        <ul className="tick-list reveal reveal--stagger">
          {submissionChecks.map((c) => <li key={c}><Check size={16} /><span>{c}</span></li>)}
        </ul>
        <p className="note-card__foot">Each team can win one cash prize, and code must stay public after the event to be eligible. Judging capacity: about 55 teams × 3 looks = 165 looks; 12 judges cover 20 tables each at 6 minutes a look, with 3 more on standby.</p>
      </div>

      <h3 className="block-title">Sponsor and MLH challenges</h3>
      <div className="partner-grid partner-grid--two reveal reveal--stagger">
        <div className="partner-card partner-card--mlh">
          <span className="card-kicker">Official member event</span>
          <img src={mlhLogoUrl} alt="Major League Hacking" />
        </div>
        <div className="partner-card">
          <span className="card-kicker">Partners</span>
          <h3>Run a challenge</h3>
          <p>Sponsor challenges are paid for by the sponsor, always opt-in, and judged on their own criteria, never the Build Different rubric. Set your own criteria and choose your own winners — we would be glad to run any MLH challenges available for this event.</p>
        </div>
      </div>

      <div className="block-actions">
        <a className="btn btn--ghost" href={`mailto:${contactEmail}`}>Partner with us <ArrowRight /></a>
        <a className="btn btn--primary" href="#/apply">Apply to build <ArrowRight /></a>
      </div>
    </PageShell>
  )
}

/* Venue — directions, the hall, and what to expect on site. */
export function VenuePage() {
  return (
    <PageShell route="venue">
      <div className="venue-inner">
        <div className="venue-copy">
          <p className="lede">HackS&apos;US VI is a single-venue, in-person event at Rajagiri School of Engineering &amp; Technology, Kochi. The hall stays open and staffed overnight, and parking and transit guidance are shared with confirmed hackers before check-in.</p>
          <ul className="dot-list reveal reveal--stagger">
            <li>One hall for 200 hackers, supervised around the clock.</li>
            <li>Hardware bench with hot tools until 01:00, safety-led.</li>
            <li>Power, water and snacks available all night.</li>
            <li>Quiet space for the hours when the build gets hard.</li>
          </ul>
          <a className="text-link" href={mapUrl} target="_blank" rel="noreferrer">Open Kochi map <ArrowRight /></a>
        </div>
        <div className="venue-card reveal" aria-label="Map to Rajagiri School of Engineering, Kochi">
          <svg className="venue-map" viewBox="0 0 640 460" role="img" aria-label="Simplified map with the route to Rajagiri, Kochi">
            <defs>
              <pattern id="venue-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M40 0H0V40" fill="none" stroke="rgba(var(--accent-rgb), 0.10)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="640" height="460" fill="#060606" />
            <rect width="640" height="460" fill="url(#venue-grid)" />
            <g fill="rgba(246,247,235,0.025)" stroke="rgba(246,247,235,0.07)">
              <rect x="56" y="56" width="128" height="76" rx="4" />
              <rect x="208" y="48" width="92" height="112" rx="4" />
              <rect x="332" y="64" width="132" height="64" rx="4" />
              <rect x="500" y="52" width="92" height="120" rx="4" />
              <rect x="64" y="184" width="104" height="84" rx="4" />
              <rect x="196" y="196" width="96" height="56" rx="4" />
              <rect x="328" y="172" width="108" height="96" rx="4" />
              <rect x="492" y="212" width="104" height="72" rx="4" />
              <rect x="96" y="344" width="120" height="72" rx="4" />
              <rect x="252" y="332" width="112" height="88" rx="4" />
              <rect x="404" y="356" width="164" height="60" rx="4" />
            </g>
            <path d="M0 300 C 120 282, 176 338, 300 320 S 520 282, 640 312 L640 460 L0 460 Z" fill="rgba(var(--accent-rgb), 0.06)" />
            <path className="venue-route" d="M86 404 L86 306 L196 306 L196 232 L330 232 L330 150 L446 150" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="7 7" strokeLinecap="round" />
            <circle className="venue-ping" cx="446" cy="150" r="18" fill="rgba(var(--accent-rgb), 0.14)" />
            <circle className="venue-ping venue-ping--late" cx="446" cy="150" r="18" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
            <circle cx="446" cy="150" r="5" fill="var(--accent)" />
          </svg>
          <div className="venue-overlay">
            <span className="venue-chip">Kochi · Kerala</span>
            <h3>Rajagiri School of Engineering</h3>
            <p>10.116° N · 76.315° E — one hall, open and staffed all weekend.</p>
          </div>
        </div>
      </div>

      <div className="block-actions">
        <a className="btn btn--primary" href="#/schedule">See what happens there <ArrowRight /></a>
      </div>
    </PageShell>
  )
}

/* FAQ — the questions we get most, plus where to reach a human. */
export function FaqPage() {
  return (
    <PageShell route="faq" tone="raise">
      <div className="faq-cta">
        <a className="btn btn--ghost" href={discordUrl} target="_blank" rel="noreferrer">Join the Discord <ArrowRight /></a>
        <a className="text-link" href={`mailto:${contactEmail}`}>{contactEmail}</a>
      </div>
      <div className="faq-list reveal reveal--rows">
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>{f.q}<ChevronDown className="faq-chevron" /></summary>
            <p>
              {f.co
                ? <>The <a href={mlhCodeOfConductUrl} target="_blank" rel="noreferrer">MLH Code of Conduct</a> applies to every attendee — hackers, volunteers, mentors, sponsors, judges, organizers and MLH staff. Report any incident to MLH at <a href="mailto:incidents@mlh.io">incidents@mlh.io</a> or call the India reporting line on 000 80004 02492. You can also speak to any organizer on-site. Reports may be made anonymously.</>
                : f.a}
            </p>
          </details>
        ))}
      </div>

      <div className="block-actions">
        <a className="btn btn--primary" href="#/apply">Still in? Apply <ArrowRight /></a>
      </div>
    </PageShell>
  )
}

/* Apply — the admission page: form, what a proposal includes, dates, rules. */
export function ApplyPage() {
  const [submitted, setSubmitted] = useState(false)
  const handleRegistration = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <PageShell route="apply">
      <p className="lede">Teams apply online with a short project idea. We aim for 450 applications, about 360 accepted and 200 hackers in the room. Shortlisting happens online before the event and there are no elimination rounds — every accepted hacker hacks the full 24 hours under the same rules.</p>

      <Countdown className="countdown--apply" target={applicationsCloseAt} />

      <div className="apply-layout">
        <div className="reg-card">
        {submitted ? (
          <div className="reg-success" role="status">
            <span className="success-mark"><Check size={20} /></span>
            <h3>You&apos;re on the list</h3>
            <p>Thanks for applying to HackS&apos;US VI. We&apos;ll send the next steps to your inbox.</p>
            <button className="text-link" type="button" onClick={() => setSubmitted(false)}>Edit application <ArrowRight /></button>
          </div>
        ) : (
          <form className="reg-form" onSubmit={handleRegistration}>
            <div className="row row--two">
              <label><span>First name</span><input name="firstName" required autoComplete="given-name" /></label>
              <label><span>Last name</span><input name="lastName" required autoComplete="family-name" /></label>
            </div>
            <div className="row row--two">
              <label><span>Age</span>
                <select name="age" required defaultValue=""><option value="" disabled>Select age</option><option>Under 18</option><option>18–20</option><option>21–24</option><option>25–29</option><option>30+</option></select>
              </label>
              <label><span>Phone number</span><input name="phone" type="tel" required autoComplete="tel" /></label>
            </div>
            <div className="row">
              <label><span>Email address</span><input name="email" type="email" required autoComplete="email" /></label>
            </div>
            <div className="row row--two">
              <label><span>School / university</span>
                <select name="school" required defaultValue=""><option value="" disabled>Select from verified list</option><option>School / university — add during review</option><option>Not currently enrolled</option></select>
              </label>
              <label><span>Level of study</span>
                <select name="studyLevel" required defaultValue=""><option value="" disabled>Select level</option><option>High school</option><option>Undergraduate</option><option>Graduate</option><option>Recent graduate</option><option>Other</option></select>
              </label>
            </div>
            <div className="row">
              <label><span>Country of residence</span>
                <select name="country" required defaultValue=""><option value="" disabled>Select country</option><option>India</option><option>United States</option><option>United Kingdom</option><option>Canada</option><option>Other</option></select>
              </label>
            </div>
            <fieldset className="consent">
              <legend>Agreements</legend>
              <label className="check"><input type="checkbox" required name="codeOfConduct" /> <span className="check-text">I have read and agree to the <a href={mlhCodeOfConductUrl} target="_blank" rel="noreferrer">MLH Code of Conduct</a>.</span></label>
              <label className="check"><input type="checkbox" required name="eventLogistics" /> <span className="check-text">I authorize you to share my application/registration information with Major League Hacking for event administration, ranking, and MLH/DEV administration (including the creation of linked accounts on MLH and DEV (dev.to)) in line with the <a href={mlhPrivacyPolicyUrl} target="_blank" rel="noreferrer">MLH Privacy Policy</a>. I further agree to the terms of both the <a href={mlhContestTermsUrl} target="_blank" rel="noreferrer">MLH Contest Terms and Conditions</a> and the <a href={mlhPrivacyPolicyUrl} target="_blank" rel="noreferrer">MLH Privacy Policy</a>.</span></label>
              <label className="check"><input type="checkbox" name="mlhEmails" /> <span className="check-text">I authorize MLH and DEV to send me occasional emails about relevant events, career opportunities, and community announcements.</span></label>
              <label className="check"><input type="checkbox" required name="partnerTerms" /> <span className="check-text">I agree to follow applicable partner terms and event rules.</span></label>
            </fieldset>
            <button className="btn btn--primary btn--block" type="submit">Submit application <ArrowRight /></button>
          </form>
        )}
        </div>

        <aside className="apply-aside reveal reveal--stagger">
          <div className="adm-box adm-box--accent">
            <h3>What an application includes</h3>
            <ul className="dot-list">
              {applicationIncludes.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
          <div className="adm-box adm-box--dash">
            <h3>Key dates</h3>
            <ul className="date-list">
              {keyDates.map((k) => <li key={k.d}><span>{k.d}</span><strong>{k.t}</strong></li>)}
            </ul>
          </div>
        </aside>
      </div>

      <h3 className="block-title">The rules of the weekend</h3>
      <ul className="rule-list reveal reveal--stagger">
        {admissionRules.map(([lead, body]) => (
          <li key={lead}><span className="rule-mark" aria-hidden="true" /><p><strong>{lead}:</strong> {body}</p></li>
        ))}
      </ul>

      <h3 className="block-title">Diversity goals</h3>
      <div className="table-wrap reveal">
        <table className="site-table">
          <thead>
            <tr><th>Diversity goal</th><th>Target</th><th>Edition V baseline</th></tr>
          </thead>
          <tbody>
            {diversityGoals.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}
          </tbody>
        </table>
      </div>
      <p className="table-note">These are goals, not quotas — and we report the results after the event.</p>

      <div className="block-actions">
        <a className="btn btn--ghost" href="#/faq">Read the FAQ <ArrowRight /></a>
      </div>
    </PageShell>
  )
}
