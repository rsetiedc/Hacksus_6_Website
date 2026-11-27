import { chromium } from 'playwright-core'
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } })
await page.goto('https://hacksus.rsetiedc.in/', { waitUntil: 'networkidle', timeout: 90000 })
await page.waitForTimeout(2000)
for (let y = 0; y < 14644; y += 700) { await page.evaluate((v)=>window.scrollTo(0,v), y); await page.waitForTimeout(90) }
await page.waitForTimeout(1500)
await page.evaluate(()=>window.scrollTo(0,0)); await page.waitForTimeout(600)
for (const [i,y] of [[1,4400],[2,5400],[3,6400],[4,7400],[5,8400],[6,9400],[7,10400],[8,11400],[9,12400],[10,13400],[11,14400]].entries ? [[1,4400],[2,5400],[3,6400],[4,7400],[5,8400],[6,9400],[7,10400],[8,11400],[9,12400],[10,13400],[11,14200]] : []) {
  await page.evaluate((v)=>window.scrollTo(0,v), y); await page.waitForTimeout(400)
  await page.screenshot({ path: `.shots/s${i}.png` })
}
const extra = await page.evaluate(()=>{
  const out = {}
  const grab = (sel) => Array.from(document.querySelectorAll(sel)).slice(0,3).map(e=>{const s=getComputedStyle(e);return {t:e.innerText.slice(0,80).replace(/\n/g,' | '), cls:(e.className||'').toString().slice(0,140), bg:s.backgroundColor, bgi:s.backgroundImage.slice(0,140), color:s.color, font:s.fontFamily, size:s.fontSize, radius:s.borderRadius, border:s.border, ls:s.letterSpacing, tt:s.textTransform, pad:s.padding}})
  out.badges = grab('[class*=rounded-full]')
  out.mono = Array.from(document.querySelectorAll('[class*=font-mono]')).slice(0,10).map(e=>({t:e.innerText.slice(0,60).replace(/\n/g,' | '),cls:e.className.toString().slice(0,90),color:getComputedStyle(e).color,size:getComputedStyle(e).fontSize}))
  out.footer = grab('footer')
  return out
})
console.log(JSON.stringify(extra, null, 1).slice(0, 7000))
await browser.close()
