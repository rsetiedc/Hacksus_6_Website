import { chromium } from 'playwright-core'
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
await page.goto('http://localhost:5173/Hacksus_6_Website/#/', { waitUntil: 'networkidle' })
await page.waitForTimeout(800)
await page.screenshot({ path: '.shots/header-logo-only.png', clip: { x: 0, y: 0, width: 1280, height: 120 } })
await page.evaluate(() => window.scrollTo(0, 900)); await page.waitForTimeout(600)
await page.screenshot({ path: '.shots/console-check.png', clip: { x: 640, y: 0, width: 640, height: 500 } })
const state = await page.evaluate(() => ({
  brandText: document.querySelector('.site-header .brand')?.textContent.trim(),
  brandName: !!document.querySelector('.site-header .brand-name'),
  consoleMark: !!document.querySelector('.console-mark'),
  consoleId: document.querySelector('.console-id')?.textContent.trim(),
  logoLoaded: document.querySelector('.site-header .brand-mark')?.naturalWidth,
}))
console.log(JSON.stringify(state))
await browser.close()
