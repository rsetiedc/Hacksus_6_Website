import { chromium } from 'playwright-core'
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })
const p = await b.newPage({ viewport: { width: 1440, height: 1000 } })
await p.goto('https://hacksus.rsetiedc.in/', { waitUntil: 'networkidle', timeout: 90000 })
await p.waitForTimeout(2500)
const r = await p.evaluate(()=>{
  const out={}
  const fixed = Array.from(document.querySelectorAll('div')).find(e=>e.getAttribute('style')&&e.getAttribute('style').includes('z-index: -1'))
  out.fixedHTML = fixed ? fixed.outerHTML.slice(0,2000) : null
  const dock = document.querySelector('.dock-container')
  out.dockHTML = dock ? dock.outerHTML.slice(0,4000) : null
  out.heroTopHTML = document.body.children[0] ? document.body.children[0].outerHTML.slice(0,3000) : null
  return out
})
console.log(JSON.stringify(r,null,1))
await b.close()
