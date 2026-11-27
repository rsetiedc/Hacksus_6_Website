/* ------------------------------------------------------------------ *
 *  HackS'US VI — single source of truth for site content.
 *  Every section of the proposal lives here and is rendered by exactly
 *  one page in the hash-routed multi-page shell (see App.jsx).
 * ------------------------------------------------------------------ */

export const mlhLogoUrl = 'https://static.mlh.io/brand-assets/logo/official/mlh-logo-color.svg'
export const mlhTrustBadgeUrl = 'https://logged-assets.s3.amazonaws.com/trust-badge/2027/mlh-trust-badge-2027-white.svg'
export const mlhTrustBadgeHref = 'https://mlh.io/na?utm_source=na-hackathon&utm_medium=TrustBadge&utm_campaign=2027-season&utm_content=white'
export const mlhCodeOfConductUrl = 'https://github.com/MLH/mlh-policies/blob/main/code-of-conduct.md'
export const mlhContestTermsUrl = 'https://github.com/MLH/mlh-policies/blob/main/contest-terms.md'
export const mlhPrivacyPolicyUrl = 'https://github.com/MLH/mlh-policies/blob/main/privacy-policy.md'
export const mapUrl = 'https://www.google.com/maps/search/Rajagiri+School+of+Engineering+and+Technology+Kochi'
export const discordUrl = 'https://discord.com/'
export const contactEmail = 'hello@hacksus.in'

/* Live countdown anchors (IST) — used by the Countdown component. */
export const applicationsCloseAt = '2026-12-31T23:59:00+05:30'
export const hackingStartsAt = '2027-01-30T12:00:00+05:30'

/* Route registry — order drives the pager at the bottom of every page. */
export const PAGES = [
  {
    route: 'story',
    label: 'Story',
    kicker: 'The story · Why HackS\'US',
    title: 'Question the obvious. Then build the alternative',
    blurb: 'Who runs HackS\'US, what Edition V proved, and the facts of Edition VI at a glance.',
  },
  {
    route: 'theme',
    label: 'Theme',
    kicker: 'The theme · Build Different',
    title: 'One open track. Every problem a founder faces',
    blurb: 'A single track, a single rubric, and the pre-events that sharpen the skill it rewards.',
  },
  {
    route: 'schedule',
    label: 'Schedule',
    kicker: 'The weekend · Hour by hour',
    title: 'Twenty-four hours, noon to noon',
    blurb: 'The full Saturday and Sunday program, from check-in to the awards on stage.',
  },
  {
    route: 'prizes',
    label: 'Prizes',
    kicker: 'Prizes · Judging · Partners',
    title: '₹80,000 cash. Five ways to win',
    blurb: 'The cash pool, how the winner is chosen, what you hand in on Devpost, and how partners take part.',
  },
  {
    route: 'venue',
    label: 'Venue',
    kicker: 'Venue · Rajagiri, Kochi',
    title: 'Find your way in',
    blurb: 'One hall, open and staffed all weekend, with everything you need under one roof.',
  },
  {
    route: 'faq',
    label: 'FAQ',
    kicker: 'Answers before you ask',
    title: 'The questions we get most',
    blurb: 'Eligibility, teams, conduct reporting and what to pack — answered in one place.',
  },
  {
    route: 'apply',
    label: 'Apply',
    kicker: 'Admissions · Apply to build',
    title: 'Save your spot',
    blurb: 'The application itself, the key dates, the selection rules and our diversity goals.',
  },
]

export const eventFacts = [
  { label: 'Date', value: 'Sat 30 – Sun 31 January 2027' },
  { label: 'Duration', value: '24 hours, noon to noon' },
  { label: 'Hackers', value: '200 students, teams of 2–4' },
  { label: 'Theme', value: 'Build Different, one open track' },
  { label: 'Prize pool', value: '₹80,000 cash' },
  { label: 'Entry', value: 'Free, by application' },
  { label: 'Venue', value: 'Rajagiri School of Engineering & Technology, Kochi' },
]

export const tracks = [
  { code: 'Co-found', name: 'Finding co-founders', detail: 'The people problem first. Tools to match, vet and bond with the humans you build a company with.' },
  { code: 'Ideas', name: 'Testing and reviving ideas', detail: 'Turn a hunch into evidence. Validate a startup concept, or drag a dead project back to something people want.' },
  { code: 'Learn', name: 'Learning entrepreneurship', detail: 'The skills school skips. Pricing, discovery, pitching and the first awkward sales call — made practical.' },
  { code: 'Funds', name: 'Early funding', detail: 'From idea to first rupee. Cap tables, tiny rounds, and honest tools for the money question founders hit first.' },
  { code: 'Well', name: 'Founder wellbeing', detail: 'Build the company without burning the builder. Tools for the loneliness, the pressure and the long game.' },
  { code: 'Ship', name: 'Reaching first users', detail: 'Zero to traction. Distribution, sign-ups and the messy in-between of getting something real in front of strangers.' },
]

export const scheduleDays = [
  {
    name: 'Saturday 30 January',
    rows: [
      { time: '09:30', label: 'Check-in and ID check', note: 'Badges, teams, and the last logistics before the clock starts.' },
      { time: '10:30', label: 'Opening ceremony', note: 'Code of Conduct, the Build Different brief, sponsor challenges and a Devpost walkthrough.' },
      { time: '11:30', label: 'Final team setup', note: 'Arrive with a crew or lock the last details now — teams are 2 to 4.' },
      { time: '12:00', label: 'Hacking starts', note: 'One open track. 24 hours on the clock, noon to noon.', key: true },
      { time: '12:30', label: 'Lunch', note: 'Served through to 14:00 so nobody loses a build hour.' },
      { time: '13:00', label: 'Mentor office hours open', note: 'Founders and backend engineers on-call for the rest of the day.' },
      { time: '17:30', label: 'Architecture check-ins', note: 'Pull up a mentor and pressure-test the call you made on your backend.' },
      { time: '19:30', label: 'Dinner', note: 'Dinner service runs to 21:00; the hall keeps building.' },
      { time: '22:00', label: 'Games, quiz + hot tools off', note: 'Soldering stops; the supervised hardware bench runs to 01:00.' },
    ]
  },
  {
    name: 'Sunday 31 January',
    rows: [
      { time: '00:00', label: 'Midnight snack', note: 'The hall stays open and staffed all night.' },
      { time: '01:00', label: 'Hardware bench closes', note: 'Hot tools off for the night; the floor stays lit and supervised.' },
      { time: '06:30', label: 'Breakfast', note: 'Fuel up to 08:00 — you are in the home stretch.' },
      { time: '08:00', label: 'Submission checklist + Devpost help desk', note: 'Demo, architecture diagram and the backend note, checked before the cutoff.' },
      { time: '11:30', label: '30-minute warning', note: 'Last call on features. Ship what you have.' },
      { time: '12:00', label: 'Devpost deadline', note: 'Code must stay public after the event to be prize-eligible.', key: true },
      { time: '12:00', label: 'Lunch + judges briefed', note: 'Sixth free meal, while judges get the same rubric in hand.' },
      { time: '13:00', label: 'Expo judging', note: 'Judges visit every table with an architecture diagram. Open to the public from 14:00.' },
      { time: '15:30', label: 'Top 6 on stage', note: 'The finalists pitch live for the whole room.' },
      { time: '16:00', label: 'Closing + awards', note: 'The ₹80,000 cash pool gets a home by 16:30.' },
    ]
  },
]

export const preEvents = [
  { when: 'Proposed 14 Nov 2026 · 12 hours', title: 'Reverse Hackathon', body: 'Teams get broken code, badly built legacy systems or deliberately flawed apps, and debug, refactor or reverse-engineer them. It trains the skill that Build Different rewards.' },
  { when: 'Proposed 12 Dec 2026', title: 'Ideathon', body: 'Teams pitch early startup ideas and get feedback from mentors and peers before they apply.' },
]

export const specials = [
  { kicker: '01 · Mentors', title: 'Mentors who have shipped', body: 'Founders and backend engineers on-site and on-call for the whole 24 hours — office hours from Saturday afternoon through the night.' },
  { kicker: '02 · Prizes', title: '₹80,000 in cash', body: '₹35,000 for the grand winner, down through ₹25,000 and ₹10,000, plus Best Beginner Hack and a People\'s Choice voted by the room.' },
  { kicker: '03 · Careers', title: 'Scouted at the expo', body: 'Partner companies walk the expo floor and may offer internships or placement interviews to the right builders.' },
]

export const prizes = [
  { kicker: 'Grand 1st', title: '₹35,000', value: 35000, note: 'Best overall on the rubric' },
  { kicker: 'Grand 2nd', title: '₹25,000', value: 25000, note: 'Runner-up' },
  { kicker: 'Grand 3rd', title: '₹10,000', value: 10000, note: 'Third place' },
  { kicker: 'Special', title: '₹5,000', value: 5000, note: 'Best Beginner Hack · judged on learning and progress' },
  { kicker: 'Special', title: '₹5,000', value: 5000, note: 'People\'s Choice · voted by hackers and expo visitors' },
]

export const editionFacts = { registrations: 433, checkIns: 364, checkInRate: 84 }

export const judging = [
  { n: '01', title: 'Originality, above all', body: 'Every team is judged on how original and well-reasoned its technical approach is — especially the backend.' },
  { n: '02', title: 'Expo judging, one rubric', body: 'Judges visit every table against the same rubric with an architecture diagram in hand. Any stack — exotic or a plain Supabase build — can score full marks.' },
  { n: '03', title: 'Top 6 on stage', body: 'The six finalists pitch live, and the winners take their share of the ₹80,000 pool.' },
]

export const submissionChecks = [
  'A working demo — code link plus a 2-minute video',
  'An architecture diagram',
  'A short note on why this backend was chosen',
  'A brief pitch on the project\'s impact on startup culture',
]

export const applicationIncludes = [
  'Team details',
  'The problem and the startup concept',
  'The proposed solution, and how it boosts startup culture',
  'The planned backend approach. "Not sure yet" is a fine answer',
]

export const keyDates = [
  { d: '16 Nov', t: 'Applications open' },
  { d: '31 Dec', t: 'Applications close' },
  { d: '4–8 Jan', t: 'Offers go out in waves' },
  { d: '26 Jan', t: 'Waitlist promoted' },
  { d: '27 Jan', t: 'Final list confirmed' },
]

export const admissionRules = [
  ['Start fresh', 'Teams may bring ideas and sketches. All code, designs and other project materials are created during the 24 hours, and nothing carries over from the pre-events.'],
  ['Selection', 'Based on completeness, eligibility and balance across first-timers, colleges and disciplines. Backend choice and pre-event attendance are never criteria. We accept about 360 to get 200 in the room, because about half of registrants do not show up. Accepted hackers confirm within 72 hours.'],
  ['Registration data', 'We collect the fields MLH requires (name, age, email, school, phone, country, level of study) and share registration data with MLH regularly. The MLH Code of Conduct and logistics boxes are required; MLH emails are opt-in. Demographic answers stay optional.'],
]

export const diversityGoals = [
  ['First-time hackers', '40%', 'Not tracked'],
  ['From outside RSET', '30%', 'Not tracked reliably'],
  ['From outside computer science', '40%', '45% outside software'],
]

export const faqs = [
  {
    q: 'Is HackS\'US free?',
    a: 'Yes. MLH Member Events cannot charge entry fees, so participation at HackS\'US is free for accepted hackers. Entry is by application and every application is reviewed.',
  },
  {
    q: 'What is the theme, and how long is it?',
    a: 'The theme is Build Different — one open track, judged above all on how original your technical approach is, especially the backend. The hack runs 24 hours, noon to noon, in person at Rajagiri, Kochi.',
  },
  {
    q: 'Who can attend?',
    a: 'HackS\'US is open to all students and recent graduates within 12 months of graduation. Developers, designers, makers — whatever your background.',
  },
  {
    q: 'What is the team size?',
    a: 'Teams are 2 to 4 hackers. Arrive with a team or sort the last details in the final team-setup block before hacking starts on Saturday.',
  },
  {
    q: 'What should I bring?',
    a: 'Laptop, chargers, valid ID, and toiletries if you plan to stay overnight. We\'ll share the final packing list before the event.',
  },
  {
    q: 'Can I use pre-existing code?',
    a: 'No. All code, designs and materials are created during the 24 hours — nothing carries over from the pre-events. You may bring ideas and sketches; open-source libraries and frameworks are fine.',
  },
  {
    q: 'How do I report a Code of Conduct issue?',
    co: true,
    a: 'The MLH Code of Conduct applies to every attendee — hackers, volunteers, mentors, sponsors, judges, organizers and MLH staff. Report any incident to MLH at incidents@mlh.io or call the India reporting line on 000 80004 02492. You can also speak to any organizer on-site. Reports may be made anonymously.',
  },
]
