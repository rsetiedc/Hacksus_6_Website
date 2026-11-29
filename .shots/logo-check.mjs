import { chromium } from 'playwright-core'
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
await page.goto('http://localhost:4173/#/', { waitUntil: 'networkidle' })
await page.waitForTimeout(800)
await page.screenshot({ path: '.shots/logo-navbar.png', clip: { x: 0, y: 0, width: 1280, height: 120 } })
const img = await page.evaluate(() => {
  const i = document.querySelector('.brand-mark')
  const r = i.getBoundingClientRect()
  return { complete: i.complete, natural: [i.naturalWidth, i.naturalHeight], rect: [r.width, r.height] }
})
console.log(JSON.stringify(img))
await browser.close()
