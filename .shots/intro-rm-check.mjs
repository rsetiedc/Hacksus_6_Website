import { chromium } from 'playwright-core'
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
await page.emulateMedia({ reducedMotion: 'reduce' })
const errors = []
page.on('pageerror', (e) => errors.push(String(e)))
await page.goto('http://localhost:5173/Hacksus_6_Website/#/', { waitUntil: 'load' })
await page.waitForTimeout(400)
const state = await page.evaluate(() => ({
  overlay: !!document.querySelector('.intro'),
  hero: !!document.querySelector('.hero-wordmark'),
}))
console.log('reduced-motion state:', JSON.stringify(state), 'errors:', JSON.stringify(errors))
await browser.close()
