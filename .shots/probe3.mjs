import { chromium } from 'playwright-core'
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const p = await b.newPage({ viewport: { width: 1440, height: 1000 } })
await p.goto('https://hacksus.rsetiedc.in/', { waitUntil: 'networkidle', timeout: 90000 })
await p.waitForTimeout(2500)
const r = await p.evaluate(()=>{
  const hero = document.querySelector('section')
  const out = { heroHTML: hero.innerHTML.slice(0, 3500) }
  out.bgImages = Array.from(document.querySelectorAll('*')).map(e=>getComputedStyle(e).backgroundImage).filter(v=>v && v!=='none' && !v.startsWith('linear-gradient')).slice(0,12)
  const firstCard = document.querySelector('.card-beveled') || document.querySelector('#details .bg-card')
  out.cardHTML = firstCard ? firstCard.outerHTML.slice(0,1200) : null
  out.images = Array.from(document.images).map(i=>i.src).slice(0,15)
  const btn = Array.from(document.querySelectorAll('button,a')).find(e=>/register now/i.test(e.innerText))
  out.btnHTML = btn ? btn.outerHTML.slice(0,1200) : null
  return out
})
console.log(JSON.stringify(r,null,1))
await b.close()
