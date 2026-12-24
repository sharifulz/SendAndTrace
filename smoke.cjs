const {chromium}=require('playwright-core');
(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true})
try{
const p=await b.newPage();p.setDefaultTimeout(3000)
p.on('pageerror',e=>console.error(e));await p.route('https://**',r=>r.abort())
await p.route('http://127.0.0.1:8047/**',r=>{const name=new URL(r.request().url()).pathname.slice(1)||'index.html';return r.fulfill({path:name})})
await p.goto('http://127.0.0.1:8047/?demo')
await p.waitForSelector('.hero')
for(let k of ['coverage','rates','pick','track/SAT-2026-1001','merchant','orders','wallet','risk','bulk','tickets','api','send','home']){
await p.evaluate(k=>location.hash=k,k);await p.waitForTimeout(160)
if(k==='merchant')await p.click('#login button')
console.log(k,(await p.innerText('main')).slice(0,45))
}
await p.setViewportSize({width:360,height:800});await p.click('#lang');await p.click('#theme')
console.log(await p.evaluate(()=>document.body.scrollWidth))
await p.click('a[href="#pick"]')
for(let k of ['sender','senderPhone','pickup','name','mobile','address'])await p.fill('[name='+k+']',k==='mobile'||k==='senderPhone'?'01700000000':'Test')
await p.click('#book button');await p.waitForSelector('#copy')
console.log(p.url())
await p.goto(require('url').pathToFileURL(require('path').resolve('Send-And-Trace.html')).href)
await p.waitForSelector('.hero')
await p.click('[href="#rates"]')
await p.fill('[name=cash]','1000')
console.log(await p.innerText('#quote'))
await p.selectOption('[name=type]','Document')
if(!await p.isDisabled('[name=cash]'))throw Error('Document COD')
}finally{await b.close()}
})()



