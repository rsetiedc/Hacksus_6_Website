import { chromium } from 'playwright-core'
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const p = await b.newPage({ viewport: { width: 1440, height: 1000 } })
await p.goto('https://hacksus.rsetiedc.in/', { waitUntil: 'networkidle', timeout: 90000 })
await p.waitForTimeout(2500)
const r = await p.evaluate(()=>{
  const out={}
  out.fixedBg = Array.from(document.querySelectorAll('div,section')).filter(e=>getComputedStyle(e).position==='fixed').map(e=>({cls:e.className.toString().slice(0,120), style:e.getAttribute('style'), bg:getComputedStyle(e).backgroundImage.slice(0,200)}))
  const cd = document.querySelector('[class*=countdown],[class*=timer]') || Array.from(document.querySelectorAll('div')).find(e=>/^DAYS$/.test((e.innerText||'').trim().slice(-4)) )
  out.cd = cd ? cd.outerHTML.slice(0,2500) : null
  const dayEl = Array.from(document.querySelectorAll('*')).find(e=>e.children.length===0 && e.textContent.trim()==='DAYS')
  out.dayParent = dayEl ? dayEl.parentElement.parentElement.outerHTML.slice(0,1500) : null
  return out
})
console.log(JSON.stringify(r,null,1))
await b.close()
