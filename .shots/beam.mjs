import { chromium } from 'playwright-core'
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
await page.goto('http://localhost:4321/#/', { waitUntil: 'networkidle' })
const samples = []
for (let i = 0; i < 12; i++) {
  await page.waitForTimeout(1000)
  samples.push(await page.evaluate(() => [...document.querySelectorAll('.bg-beam')].map(b => getComputedStyle(b).opacity)))
}
await page.screenshot({ path: '.shots/beam.png' })
console.log(JSON.stringify(samples))
await browser.close()
