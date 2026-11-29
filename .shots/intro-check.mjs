import { chromium } from 'playwright-core'
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
const errors = []
page.on('pageerror', (e) => errors.push('pageerror: ' + String(e)))
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()) })
await page.goto('http://localhost:5173/Hacksus_6_Website/#/', { waitUntil: 'commit' })
const t0 = Date.now()
const at = async (ms, name) => {
  const wait = ms - (Date.now() - t0)
  if (wait > 0) await page.waitForTimeout(wait)
  await page.screenshot({ path: `.shots/intro-${name}.png` })
}
await at(300, 't03')
await at(1000, 't10')
await at(1800, 't18')
await at(2300, 't23')
await at(3200, 't32')
const state = await page.evaluate(() => ({
  overlayGone: !document.querySelector('.intro'),
  heroVisible: !!document.querySelector('.hero-wordmark'),
  navVisible: !!document.querySelector('.site-header'),
}))
console.log('state:', JSON.stringify(state))
console.log('errors:', JSON.stringify(errors))
await browser.close()
