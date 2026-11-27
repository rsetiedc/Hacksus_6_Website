import { chromium } from 'playwright-core'
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 })
await page.goto('https://hacksus.rsetiedc.in/', { waitUntil: 'networkidle', timeout: 60000 })
await page.waitForTimeout(4000)
await page.screenshot({ path: '/Users/ryangeorge/hacksus6.0/.shots/ref-hero.png' })
await page.screenshot({ path: '/Users/ryangeorge/hacksus6.0/.shots/ref-full.png', fullPage: true })
const html = await page.evaluate(() => document.body.innerHTML)
await browser.close()
