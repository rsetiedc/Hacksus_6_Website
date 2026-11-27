import { chromium } from 'playwright-core'
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
const shots = [
  ['http://localhost:4173/#/', 'home-top', 0],
  ['http://localhost:4173/#/', 'home-statement', 900],
  ['http://localhost:4173/#/', 'home-special', 1750],
  ['http://localhost:4173/#/', 'home-explore', 2600],
  ['http://localhost:4173/#/schedule', 'schedule', 400],
  ['http://localhost:4173/#/prizes', 'prizes', 300],
  ['http://localhost:4173/#/venue', 'venue', 500],
  ['http://localhost:4173/#/faq', 'faq', 300],
  ['http://localhost:4173/#/apply', 'apply', 400],
]
for (const [url, name, scroll] of shots) {
  await page.goto(url, { waitUntil: 'networkidle' })
  if (scroll) await page.evaluate((y) => window.scrollTo(0, y), scroll)
  await page.waitForTimeout(1400)
  await page.screenshot({ path: `.shots/anim-${name}.png` })
}
// console errors check
const errors = []
page.on('pageerror', (e) => errors.push(String(e)))
await page.goto('http://localhost:4173/#/apply', { waitUntil: 'networkidle' })
await page.waitForTimeout(800)
console.log('pageerrors:', JSON.stringify(errors))
await browser.close()
