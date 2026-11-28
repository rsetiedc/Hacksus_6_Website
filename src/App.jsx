import { useEffect, useState } from 'react'
import { SiteLayout } from './layout'
import { Intro } from './Intro'
import { HomePage } from './pages/Home'
import { StoryPage, ThemePage, SchedulePage } from './pages/EventPages'
import { PrizesPage, VenuePage, FaqPage, ApplyPage } from './pages/AttendPages'

/* Hash routes: #/ · #/story · #/theme · #/schedule · #/prizes · #/venue · #/faq · #/apply */
const ROUTES = {
  '': HomePage,
  story: StoryPage,
  theme: ThemePage,
  schedule: SchedulePage,
  prizes: PrizesPage,
  venue: VenuePage,
  faq: FaqPage,
  apply: ApplyPage,
}

/* Old single-page anchors keep working by landing on the right page. */
const LEGACY = {
  story: 'story',
  tracks: 'theme',
  theme: 'theme',
  weekend: 'schedule',
  schedule: 'schedule',
  partners: 'prizes',
  prizes: 'prizes',
  venue: 'venue',
  faq: 'faq',
  registration: 'apply',
  apply: 'apply',
}

function readHash() {
  const h = window.location.hash
  if (h.startsWith('#/')) return h.slice(2).split('?')[0]
  const plain = h.replace(/^#/, '')
  return LEGACY[plain] || null
}

function useHashRoute() {
  const [route, setRoute] = useState(() => readHash() ?? '')
  useEffect(() => {
    const onHash = () => {
      const next = readHash()
      // Plain in-page anchors (#page-main, #explore) only scroll — they never change the page.
      if (next === null) return
      setRoute(next)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return route
}

function App() {
  const raw = useHashRoute()
  const route = ROUTES[raw] ? raw : ''
  const Page = ROUTES[route]
  // The intro overlay plays on first load; the page mounts as the overlay fades
  // so the hero entrance reads as the reveal (see Intro.jsx).
  const [introState, setIntroState] = useState('playing') // playing | revealing | gone
  return (
    <>
      {introState !== 'gone' && (
        <Intro
          onReveal={() => setIntroState('revealing')}
          onGone={() => setIntroState('gone')}
        />
      )}
      {introState !== 'playing' && (
        <SiteLayout route={route}>
          <div className="route-in" key={route}>
            <Page />
          </div>
        </SiteLayout>
      )}
    </>
  )
}

export default App
