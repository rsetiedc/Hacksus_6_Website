import { chromium } from 'playwright-core'
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 })
await page.goto('https://hacksus.rsetiedc.in/', { waitUntil: 'networkidle', timeout: 90000 })
await page.waitForTimeout(3000)
const h = await page.evaluate(() => document.documentElement.scrollHeight)
console.log('scrollHeight', h)
const info = await page.evaluate(() => {
  const pick = (el) => { if(!el) return null; const s = getComputedStyle(el); return { tag: el.tagName, cls: el.className, font: s.fontFamily, size: s.fontSize, weight: s.fontWeight, ls: s.letterSpacing, color: s.color, bg: s.backgroundColor, lh: s.lineHeight, tt: s.textTransform } }
  const out = {}
  out.body = pick(document.body)
  out.h1 = pick(document.querySelector('h1'))
  out.h2 = pick(document.querySelector('h2'))
  out.header = pick(document.querySelector('header'))
  out.nav = pick(document.querySelector('header nav'))
  out.mainSections = Array.from(document.querySelectorAll('main > *')).slice(0,20).map(e=>({tag:e.tagName, cls:e.className, id:e.id}))
  out.allH2 = Array.from(document.querySelectorAll('h2')).map(e=>({t:e.innerText, cls:e.className, size:getComputedStyle(e).fontSize, font:getComputedStyle(e).fontFamily, tt:getComputedStyle(e).textTransform, ls:getComputedStyle(e).letterSpacing}))
  out.allH3 = Array.from(document.querySelectorAll('h3')).slice(0,14).map(e=>({t:e.innerText.slice(0,40), cls:e.className, size:getComputedStyle(e).fontSize, font:getComputedStyle(e).fontFamily}))
  out.buttons = Array.from(document.querySelectorAll('a,button')).filter(e=>/register|apply|submit|join|view|explore|ticket/i.test(e.innerText)).slice(0,8).map(e=>{const s=getComputedStyle(e);return {t:e.innerText.replace(/\n/g,' ').slice(0,40), cls:e.className.slice(0,120), bg:s.backgroundColor,color:s.color,radius:s.borderRadius,font:s.fontFamily,size:s.fontSize,ls:s.letterSpacing,tt:s.textTransform, border:s.border}})
  return out
})
console.log(JSON.stringify(info, null, 1))
const shots = [[0,1000,'a'],[1000,2200,'b'],[2200,3400,'c'],[3400,4600,'d'],[4600,h,'e']]
for (const [y1,y2,name] of shots) { await page.screenshot({ path: `.shots/ref-${name}.png`, clip: { x:0, y:y1, width:1440, height: Math.min(1000, Math.max(200, h-y1)) }, fullPage: true }).catch(()=>{}) }
await browser.close()
