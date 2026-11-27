import { chromium } from 'playwright-core'
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
const errors = []
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
page.on('pageerror', e => errors.push('PAGEERROR ' + e.message))
page.on('response', r => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`) })
for (const r of ['#/', '#/story', '#/theme', '#/schedule', '#/prizes', '#/venue', '#/faq', '#/apply']) {
  await page.goto('http://localhost:4321/' + r, { waitUntil: 'networkidle' })
  await page.waitForTimeout(150)
}
await page.goto('http://localhost:4321/#/', { waitUntil: 'networkidle' })
await page.waitForTimeout(1500)
const state = await page.evaluate(() => {
  const scene = document.querySelector('.bg-scene')
  const cs = getComputedStyle(scene)
  return {
    exists: !!scene,
    zIndex: cs.zIndex,
    position: cs.position,
    pointerEvents: cs.pointerEvents,
    blobs: [...document.querySelectorAll('.bg-blob')].map(b => getComputedStyle(b).animationName),
    mesh: getComputedStyle(document.querySelector('.bg-mesh')).animationName,
    beams: [...document.querySelectorAll('.bg-beam')].map(b => getComputedStyle(b).animationName),
    hitTest: document.elementFromPoint(640, 450)?.className || document.elementFromPoint(640, 450)?.tagName,
    overflow: document.documentElement.scrollWidth > window.innerWidth,
  }
})
await page.screenshot({ path: '.shots/b-home.png' })
await page.evaluate(() => window.scrollTo(0, 1750)); await page.waitForTimeout(1200)
await page.screenshot({ path: '.shots/b-special.png' })
await page.evaluate(() => window.scrollTo(0, 3600)); await page.waitForTimeout(1200)
await page.screenshot({ path: '.shots/b-explore.png' })
await page.setViewportSize({ width: 390, height: 844 }); await page.waitForTimeout(500)
await page.screenshot({ path: '.shots/b-mobile.png' })
const mob = await page.evaluate(() => ({ overflow: document.documentElement.scrollWidth > window.innerWidth }))
console.log(JSON.stringify({ errors, state, mob }, null, 2))
await browser.close()
