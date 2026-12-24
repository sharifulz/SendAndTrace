// Run only against an isolated local test database.
const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 const server=require('node:http').createServer((req,res)=>{
 const name=req.url.split('?')[0].slice(1)||'index.html'
 if(!/^[\w.-]+$/.test(name)||!require('node:fs').existsSync(name)){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',({'js':'text/javascript','html':'text/html; charset=utf-8','svg':'image/svg+xml','css':'text/css'})[name.split('.').pop()]||'application/json')
 res.end(require('node:fs').readFileSync(name))
})
server.listen(8000,'127.0.0.1')
try{
 const page=await browser.newPage();page.on('console',m=>console.log(m.text().slice(0,180)))
 page.setDefaultTimeout(6000)
 page.on('pageerror',console.error)
 page.on('dialog',async d=>{console.error(d.message());await d.dismiss()})
 page.on('requestfailed',r=>{if(r.url().includes('8282'))console.error(r.failure())})
 await page.route('https://**',r=>r.abort())
 const go=async hash=>{await page.goto('http://localhost:8000/#'+hash)}
 const fill=(f,k,v)=>page.fill(f+' [name='+k+']',v)
 const click=s=>page.click(s)
 const password='test-only-password'
 async function auth(mobile,role){
 await go('merchant')
 const f=role?'#register':'#login'
 if(role){await fill(f,'name',role);await page.selectOption(f+' select',role)}
 await fill(f,'mobile',mobile);await fill(f,'password',password)
 await click(f+' button');await page.waitForSelector('#logout')
 }
 const n=Date.now().toString().slice(-7)
 await auth('0171'+n,'USER')
 await click('main [href="#pick"]')
 for(const [k,v] of Object.entries({pickup:'Street A',address:'Street B',name:'Demo Buyer',mobile:'01700000004'}))await fill('#book',k,v)
 await click('#book button')
 await page.waitForSelector('#copy')
 const trace=page.url()
 console.log(trace)
 await go('merchant');await click('#logout')
 await auth('0172'+n,'MERCHANT');await click('#logout')
 await auth('01700000001')
 await click('[data-post*="approve"]')
 await page.waitForSelector('[data-post*="approve"]',{state:'detached'})
 await click('#logout')
 await auth('0172'+n)
 for(const stage of ['ACCEPTED','PICKED_UP','AT_HUB','OUT_FOR_DELIVERY','DELIVERED'])await click('[data-post$="/'+stage+'"]')
 await page.waitForSelector('#records strong:text("Delivered")')
 await click('#logout')
 await page.goto(trace)
 await page.waitForSelector('#copy')
 const text=await page.innerText('#traceResult')
 assert(text.includes('Delivered')&&!text.includes('Street B'))
 console.log('PASS')
 }finally{server.close();await browser.close()}
})()


