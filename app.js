import {price,statuses,phone,valid,service,id,csv} from './domain.js'
import {online,authKey,request,stages,actions} from './api.js'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],main=$('main')
const [div,dist,up,union]=await Promise.all(['divisions','districts','upazilas','unions'].map(async n=>(await (await fetch(n+'.json')).json())[2].data))
dist.sort((a,b)=>a.name.localeCompare(b.name))
const now=()=>new Date().toISOString(),sample='SAT-2026-1001'
function parcel(a,code=id()){
 return {...a,...price(a),code,status:'Review',events:[['Review',now()]]}
}
let db=await service.load()
if(!db){
 let a={from:'47',to:'1',name:'Demo Buyer',mobile:'01700000000',address:'Demo Road',kg:1,cash:1000,type:'Regular',service:'Regular',mode:'Home',owner:'demo'}
 let p=parcel(a,sample),d=parcel(a,'SAT-2026-1002')
 for(let s of ['Pending','Picked up','At hub','Out for delivery','Delivered']){
 for(let x of s==='Out for delivery'||s==='Delivered'?[d]:[p]){x.status=s;x.events.push([s,now()])}}
 db={orders:[p,d],users:[{key:'demo',name:'Demo Shop'}],tickets:[],payouts:[],messages:[]}
 await service.save(db)
}
let bn=localStorage.lang==='bn',user=localStorage.merchant||'',map,route,code,selected='47'
const t=(e,b)=>bn?b:e,N=x=>bn?x.bn_name:x.name,esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const dict={'Review':'পর্যালোচনায়',Pending:'অপেক্ষমাণ','Picked up':'সংগৃহীত','At hub':'হাবে','Out for delivery':'ডেলিভারির পথে',Ready:'সংগ্রহের জন্য প্রস্তুত',Delivered:'ডেলিভারি সম্পন্ন',Partial:'আংশিক ডেলিভারি',Returning:'ফেরত পথে',Returned:'ফেরত এসেছে',Cancelled:'বাতিল',Hold:'স্থগিত',Regular:'সাধারণ',Document:'ডকুমেন্ট',Book:'বই',Express:'এক্সপ্রেস',Home:'বাসায়',Point:'পয়েন্ট',Open:'খোলা',Resolved:'সমাধান হয়েছে',Paid:'পরিশোধিত',Failed:'ব্যর্থ'}
const tr=k=>bn?dict[k]||k:k,money=x=>'৳'+Number(x).toLocaleString(bn?'bn-BD':'en-US',{maximumFractionDigits:2}),D=k=>dist.find(d=>d.id===(k==='sub'?'47':k)),zone=k=>k==='sub'?t('Dhaka Suburban','ঢাকা শহরতলি'):k==='47'?t('Dhaka City','ঢাকা শহর'):N(D(k)),coords=d=>[+d.lat,+d.lon]
const pages={home:['Home','হোম'],track:['Track','ট্র্যাক'],rates:['Rates','চার্জ'],coverage:['Coverage','কভারেজ'],business:['Business','ব্যবসা'],about:['About','পরিচিতি'],contact:['Contact','যোগাযোগ']}
const tools={merchant:['Overview','সারাংশ'],send:['Send parcel','পার্সেল পাঠান'],orders:['Parcels','পার্সেল'],bulk:['Bulk upload','বাল্ক আপলোড'],risk:['Risk check','ঝুঁকি যাচাই'],wallet:['Wallet','ওয়ালেট'],tickets:['Support','সহায়তা'],api:['API','এপিআই']}
const link=(k,v,cl='')=>`<a class="${cl} ${route===k?'active':''}" href="#${k}">${v}</a>`
const nav=o=>Object.entries(o).map(([k,v])=>link(k,t(...v))).join('')
const brand=`<a class="brand" href="#home"><svg width="35" height="36" viewBox="0 0 40 40"><path fill="currentColor" d="M0 5h39L25 19H8zm10 18h22L11 39l4-11z"/></svg>Send<span>&amp;</span>Trace</a>`
const btn=(s,k='')=>`<button ${k}>${s}</button>`,field=(s,n,type='text',attr='required')=>`<label>${s}<input name="${n}" type="${type}" ${attr}></label>`
const opt=(k,v)=>`<option value="${esc(k)}">${esc(v)}</option>`,sel=(s,k,o)=>`<label>${s}<select name="${k}">${Array.isArray(o)?o.map(x=>opt(x,tr(x))).join(''):o}</select></label>`
const box=s=>`<article>${s}</article>`,grid=s=>`<div class="grid">${s}</div>`,heading=s=>`<h1>${s}</h1>`
const mapbox='<div id="map"></div>',own=()=>db.orders.filter(a=>a.owner===user),go=k=>{if(location.hash==='#'+k)render();else location.hash=k}
function search(){return `<form id="search"><input required aria-label="Tracking ID" placeholder="${t('Enter tracking ID or paste a link','ট্র্যাকিং আইডি বা লিংক দিন')}">${btn(t('Track parcel →','ট্র্যাক করুন →'))}</form><small>${t('Try a sample','নমুনা দেখুন')} · ${link('track/'+sample,sample)}</small>`}
function home(){
 return `<section class="hero"><div><strong>● &nbsp; ${t('BANGLADESH COURIER SERVICE','বাংলাদেশ কুরিয়ার সার্ভিস')}</strong>
<h1>${t('Send with ease.<br><em>Trace every step.</em>','সহজেই পাঠান।<br><em>প্রতি ধাপে জানুন।</em>')}</h1>
<p>${t('From pickup to doorstep, follow your parcel anywhere in Bangladesh. No account needed.','পিকআপ থেকে গন্তব্য পর্যন্ত সারা বাংলাদেশে পার্সেল ট্র্যাক করুন। অ্যাকাউন্ট লাগবে না।')}</p>${search()}</div><img src="truck.svg" alt=""></section>
<div class="cards">${[['pick','M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M8 5l9 5','Pick & Drop','পিক অ্যান্ড ড্রপ','Book a doorstep pickup','বাসা থেকে পিকআপ বুক করুন'],['rates','M5 2h14v20H5zM8 6h8M8 10h1m3 0h1m3 0h.1M8 14h1m3 0h1m3 0h.1M8 18h1m3 0h1m3 0h.1','Delivery rates','ডেলিভারি চার্জ','Calculate your delivery cost','ডেলিভারি খরচ হিসাব করুন'],['coverage','M12 22Q3 13 4 9a8 8 0 1116 0Q20 14 12 22M15 9a3 3 0 11-6 0 3 3 0 116 0','Coverage map','কভারেজ ম্যাপ','Explore all 64 districts','৬৪টি জেলা দেখুন']].map(([k,path,e,b,x,y])=>link(k,`<svg viewBox="0 0 24 24"><path d="${path}"/></svg><div><b>${t(e,b)}</b><small>${t(x,y)}</small></div>↗`)).join('')}</div>
<section class="strip"><h2>${t('Delivering for your business?','ব্যবসার জন্য ডেলিভারি?')}</h2>${link('business',t('Explore merchant services →','মার্চেন্ট সেবা দেখুন →'),'button')}</section>`
}
function initMap(center=[23.7,90.4],zoom=7){
 if(!window.L)return
 map=L.map('map',{zoomAnimation:false}).setView(center,zoom)
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map)
}
function marker(d){return L.circleMarker(coords(d),{radius:8,color:'#007869',fillOpacity:.85}).addTo(map).bindPopup(esc(N(d))+' · '+t('Demo point','ডেমো পয়েন্ট'))}
function coverage(){
 main.innerHTML=heading(t('Coverage map','কভারেজ ম্যাপ'))+`<p>${t('8 divisions · 64 districts · 497 upazila records · 4,541 union records','৮ বিভাগ · ৬৪ জেলা · ৪৯৭ উপজেলা রেকর্ড · ৪৫৪১ ইউনিয়ন রেকর্ড')}</p><div class="grid"><div><input id="find" placeholder="${t('Division, district, upazila or union','বিভাগ, জেলা, উপজেলা বা ইউনিয়ন')}"><div id="list"></div></div><div>${mapbox}<div id="details"></div></div></div>`
 initMap()
 function show(d,focus=true){
 selected=d.id
 if(map&&focus)map.setView(coords(d),10)
 $('#details').innerHTML=box(`<b>${N(d)} · ${t('Demo hub','ডেমো হাব')}</b><p>${t('Estimated 1–4 days · Contact unavailable','সম্ভাব্য ১–৪ দিন · যোগাযোগ অনুপলব্ধ')}</p>${link('pick/'+d.id,t('Send here →','এখানে পাঠান →'))}`)
 }
 if(map)dist.forEach(d=>marker(d).on('click',()=>show(d)))
 show(D(selected),false)
 const rows=dist.map(d=>[d,N(div.find(v=>v.id===d.division_id)),up.filter(u=>u.district_id===d.id).map(u=>[u,union.filter(x=>x.upazilla_id===u.id)])])
 $('#find').oninput=()=>{
 const q=$('#find').value.trim().toLowerCase(),match=x=>(x.name+' '+x.bn_name).toLowerCase().includes(q)
 $('#list').innerHTML=rows.map(([d,v,areas])=>{
 let full=match(d)||match(div.find(x=>x.id===d.division_id))
 let hits=areas.map(([u,us])=>{let sub=full||match(u)?us:us.filter(match)
 return full||match(u)||sub.length?`<details><summary>${N(u)} (${sub.length})</summary>${sub.map(N).join(', ')}</details>`:''}).join('')
 return full||hits?`<details ${q?'open':''}><summary>${N(d)} · ${v}</summary>${btn(t('View hub','হাব দেখুন'),'data-d="'+d.id+'"')}${hits}</details>`:''}).join('')||t('No results','ফলাফল নেই')
 all('[data-d]').forEach(b=>b.onclick=()=>show(D(b.dataset.d)))
 }
 $('#find').oninput()
}
const data=f=>Object.fromEntries(new FormData(f)),save=async()=>{try{await service.save(db)}catch{db=await service.load();alert(t('Storage full','স্টোরেজ পূর্ণ'));throw Error('storage')}}
function booking(){
 let rates=route==='rates',guest=route==='pick',options=['47','sub',...dist.map(d=>d.id).filter(k=>k!=='47')].map(k=>opt(k,zone(k))).join('')
 main.innerHTML+=heading(rates?t('Delivery calculator','ডেলিভারি হিসাব'):guest?t('Pick & Drop','পিক অ্যান্ড ড্রপ'):t('Send parcel','পার্সেল পাঠান'))+
 `<form id="book" class="grid">${box(grid(sel(t('Pickup','পিকআপ'),'from',options)+sel(t('Destination','গন্তব্য'),'to',options)+sel(t('Item','ধরন'),'type',['Regular','Document','Book'])+field(t('Weight (kg)','ওজন (কেজি)'),'kg','number','min=".5" max="600" step=".1" value=".5" required')+sel(t('Service','সেবা'),'service',['Regular','Express'])+sel(t('Delivery','ডেলিভারি'),'mode',['Home','Point']))+field(t('Cash to collect','ক্যাশ সংগ্রহ'),'cash','number','min="0" value="0" step=".01"')+
 (rates?'':field(t('Sender','প্রেরক'),'sender')+field(t('Sender phone','প্রেরকের ফোন'),'senderPhone','tel')+field(t('Pickup address','পিকআপ ঠিকানা'),'pickup')+field(t('Recipient','প্রাপক'),'name')+field(t('Recipient phone','প্রাপকের ফোন'),'mobile','tel')+field(t('Area and address','এলাকা ও ঠিকানা'),'address')+t('Tap to pin destination','গন্তব্য চিহ্নিত করুন')+mapbox+'<output></output>'))}
 ${box('<div id="quote"></div>'+btn(rates?t('Continue to Pick & Drop','পিক অ্যান্ড ড্রপ'):t('Confirm booking','বুকিং নিশ্চিত করুন'))+`<p>${t('Demo rates · Pick & Drop minimum ৳80 · ৳20 per additional kg. COD applies after delivery. Excludes tax.','ডেমো চার্জ · পিক অ্যান্ড ড্রপ সর্বনিম্ন ৳৮০ · অতিরিক্ত প্রতি কেজি ৳২০। ডেলিভারির পর সিওডি। কর বাদে।')}</p>`)}</form>`
 const f=$('#book'),e=f.elements
 if(D(code))e.to.value=code
 if(guest&&sessionStorage.quote){let a=JSON.parse(sessionStorage.quote);for(let k in a)if(e[k])e[k].value=a[k];sessionStorage.removeItem('quote')}
 let pin,dot
 if(!rates){
 initMap(coords(D(e.to.value)),10)
 map?.on('click',ev=>{pin=[ev.latlng.lat,ev.latlng.lng];dot?.remove();dot=L.circleMarker(pin).addTo(map);$('output').textContent=pin.map(x=>x.toFixed(5)).join(', ')})
 e.to.onchange=()=>{pin=null;dot?.remove();$('output').textContent='';map?.setView(coords(D(e.to.value)),10)}
 }
 function update(){
 let doc=e.type.value==='Document';e.cash.disabled=doc;if(doc)e.cash.value=0
 let diff=e.from.value!==e.to.value;e.service.options[1].disabled=diff;if(diff)e.service.value='Regular'
 try{
 let a={...data(f),cash:+e.cash.value,guest},q=price(a)
 $('#quote').innerHTML=`<strong>${zone(a.from)} → ${zone(a.to)}</strong><h2>${t('Delivery','ডেলিভারি')} ${money(q.charge)}</h2><p>${a.mode==='Point'?zone(a.to)+t(' demo hub',' ডেমো হাব'):''}</p>1% COD · ${money(q.fee)}<h3>${q.net<0?t('Due','বকেয়া'):t('Net payout','নিট প্রাপ্য')} ${money(Math.abs(q.net))}</h3>`
 return a
 }catch{$('#quote').textContent=t('Check weight and cash','ওজন ও টাকা যাচাই করুন')}
 }
 f.oninput=update;update()
 f.onsubmit=async ev=>{ev.preventDefault();let a=update();if(!a)return
 if(rates){sessionStorage.quote=JSON.stringify(a);return go('pick')}
 if(!valid(a.mobile)||!valid(a.senderPhone))return bad()
 if(online){
 const button=f.querySelector('button')
 if(button.disabled)return
 button.disabled=true
 try{
 const p=await request('/parcels',{recipient:a.name,recipientMobile:phone(a.mobile),pickup:a.pickup,
 destination:a.address+(pin?' ('+pin.map(n=>n.toFixed(5)).join(', ')+')':''),originZone:a.from,targetZone:a.to,
 item:a.type,weight:+a.kg,cod:a.cash,deliveryMode:a.mode,deliveryService:a.service})
 go('track/'+p.serial)
 }catch(e){alert(problem(e));if(e.status===401)render()}finally{button.disabled=false}
 return
 }
 let p=parcel({...a,pin,owner:guest?null:user});db.orders.unshift(p);await save();go('track/'+p.code)}
}
const bad=()=>alert(t('Check input and Bangladesh mobile number','তথ্য ও মোবাইল নম্বর যাচাই করুন'))
function track(){
 let p=db.orders.find(x=>x.code===code||x.returnCode===code)
 main.innerHTML=heading(t('Track a parcel','পার্সেল ট্র্যাক করুন'))+search()
 if(online&&code&&code!==sample)return serverTrace()
 if(!p){if(code)main.innerHTML+=box(t('Parcel not found in this browser','এই ব্রাউজারে পার্সেল পাওয়া যায়নি'));return}
 let path=[D(p.from),D(p.to)]
 main.innerHTML+=grid(box(`<strong>${p.code}</strong> ${p.returnCode?link("track/"+p.returnCode,t("Return ","ফেরত ")+p.returnCode):""}<h2>${tr(p.status)}</h2>${zone(p.from)} → ${zone(p.to)} · ${tr(p.mode)}<p>${t('Recipient','প্রাপক')} •••${phone(p.mobile).slice(-4)} · COD ${money(p.actual??p.cash)}</p>${p.events.map(([s,time])=>`<p>● ${tr(s)} · ${new Date(time).toLocaleString(bn?'bn-BD':'en-GB')}</p>`).join('')}${btn(t('Copy link','লিংক কপি'),'id="copy"')} ${link('contact',t('Get help','সহায়তা'))}`)+box(mapbox+t('Simulated route · Demo rider 07 · Links for new orders work in this browser only.','নমুনা রুট · ডেমো রাইডার ০৭ · নতুন অর্ডারের লিংক শুধু এই ব্রাউজারে কাজ করবে।')))
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);$('#copy').textContent='✓'}catch{prompt('URL',location.href)}}
 initMap()
 if(map){path.forEach(marker);map.fitBounds(L.polyline(path.map(coords),{dashArray:'6 8'}).addTo(map).getBounds(),{maxZoom:12,padding:[25,25]})}
}
function account(){
 main.innerHTML=heading(t('Merchant access','মার্চেন্ট প্রবেশ'))+grid(box(`<form id="login">${sel(t('Local demo profile','স্থানীয় ডেমো প্রোফাইল'),'key',db.users.map(u=>opt(u.key,u.name)).join(''))}${btn(t('Sign in','প্রবেশ'))}</form>`)+box(`<form id="register">${field(t('Business name','ব্যবসার নাম'),'name')+field(t('Phone','ফোন'),'mobile','tel')+field(t('Pickup address','পিকআপ ঠিকানা'),'address')+field(t('Email','ইমেইল'),'email','email')+btn(t('Register','নিবন্ধন'))}</form>`))
 function login(k){user=localStorage.merchant=k;go('merchant')}
 $('#login').onsubmit=e=>{e.preventDefault();login(data(e.target).key)}
 $('#register').onsubmit=async e=>{e.preventDefault();let a=data(e.target);if(!valid(a.mobile))return bad();a.key=id();db.users.push(a);await save();login(a.key)}
}
function orders(){
 main.innerHTML+=grid(field(t('Search','অনুসন্ধান'),'filter','search','')+sel(t('Status','অবস্থা'),'status',opt('',t('All','সব'))+[...new Set(own().map(p=>p.status))].map(s=>opt(s,tr(s))).join('')))+'<div id="items"></div>'
 function draw(){
 $('#items').innerHTML=own().filter(p=>(!$('[name=status]').value||p.status===$('[name=status]').value)&&[p.code,p.name,p.mobile].join(' ').toLowerCase().includes($('[name=filter]').value.toLowerCase())).map(p=>{
 let moves=p.status==='Hold'?[p.resume]:(statuses[p.status]||[]).filter(s=>s!==(p.mode==='Home'?'Ready':'Out for delivery'))
 return box(`<div class="strip"><div>${link('track/'+p.code,p.code)}<h3>${esc(p.name)} · ${tr(p.status)}</h3>${zone(p.to)} · ${esc(p.address)} · ${esc(p.mobile)} · COD ${money(p.cash)}</div><div>${btn(t('Print label','লেবেল প্রিন্ট'),'data-print="'+p.code+'"')}${moves.length?`<form data-update="${p.code}">${sel(t('Simulate scan','ডেমো স্ক্যান'),'next',moves)}${btn(t('Update','আপডেট'))}</form>`:''}</div></div>`)
 }).join('')||t('No parcels','পার্সেল নেই')
 all('[data-print]').forEach(b=>b.onclick=()=>{let el=b.closest('article');el.classList.add('print');window.print();el.classList.remove('print')})
 all('[data-update]').forEach(f=>f.onsubmit=async e=>{
 e.preventDefault();let p=own().find(x=>x.code===f.dataset.update),s=f.elements.next.value
 if(s==='Hold')p.resume=p.status
 if(s==='Partial'){let n=prompt(t('Actual cash collected','সংগৃহীত টাকা'));if(n===null||!(+n>=0&&+n<=p.cash))return;p.actual=+n}
 p.status=s;p.events.push([s,now()])
 if(s==='Partial'){p.returnCode=id();p.status='Returning';p.events.push(['Returning',now()])}else if(s==='Returning')p.returnCode=id()
 await save();render()})
 }
 $('[name=filter]').oninput=draw;$('[name=status]').onchange=draw;draw()
}
function wallet(){
 let payments=db.payouts.filter(p=>p.owner===user)
 let entries=own().map(p=>[p,p.events.some(([s])=>s==='Picked up')?price({...p,cash:p.actual??(p.status==='Delivered'?p.cash:0)}).net:0])
 let balance=+(entries.reduce((a,x)=>a+x[1],0)-payments.filter(p=>p.status!=='Failed').reduce((a,x)=>a+x.amount,0)).toFixed(2)
 main.innerHTML+=grid(box(`<h2>${t('Available','প্রাপ্য')} ${money(balance)}</h2><form id="pay">${sel(t('Method','মাধ্যম'),'method',['bKash','Nagad','Rocket','Bank Transfer'])+field(t('Amount','পরিমাণ'),'amount','number',`required min=".01" step=".01" max="${balance}"`)+btn(t('Request payout','পেমেন্ট অনুরোধ'))}</form>`)+box(entries.map(([p,n])=>`<p>${p.code} · ${money(n)}</p>`).join('')+t('Return charge ৳0','ফেরত চার্জ ৳০')))
 payments.forEach(p=>main.innerHTML+=box(p.method+' '+money(p.amount)+' '+tr(p.status)+(p.status==='Pending'?['Paid','Failed'].map(s=>btn(tr(s),`data-pay="${p.key}" data-state="${s}"`)).join(''):'')))
 $('#pay').onsubmit=async e=>{e.preventDefault();let a=data(e.target);db.payouts.push({...a,key:id(),amount:+a.amount,status:'Pending',owner:user});await save();render()}
 all('[data-pay]').forEach(b=>b.onclick=async()=>{payments.find(p=>p.key===b.dataset.pay).status=b.dataset.state;await save();render()})
}
function bulk(){
 const header='invoice,name,phone,district,address,kg,cash'
 main.innerHTML+=box(`<a download="orders.csv" href="data:text/csv;charset=utf-8,${encodeURIComponent(header+'\nINV1,Demo,01700000000,Cumilla,Demo Road,1,1000')}">${t('Download template','টেমপ্লেট ডাউনলোড')}</a><p>CSV · 500 · ${t('Dhaka City pickup · Regular home delivery','ঢাকা সিটি পিকআপ · সাধারণ হোম ডেলিভারি')}</p><input type="file" accept=".csv"><div id="preview"></div>`)
 $('input[type=file]').onchange=async e=>{
 let preview=$('#preview');preview.innerHTML=''
 try{
 let [head,...rows]=csv(await e.target.files[0].text())
 if(head.join(',')!==header||!rows.length||rows.length>500)throw Error()
 let seen=new Set(own().map(p=>p.invoice))
 let list=rows.map(([invoice,name,mobile,d,address,kg,cash,...rest],i)=>{
 let to=dist.find(x=>[x.name,x.bn_name,zone(x.id)].includes(d))?.id
 if(!invoice||seen.has(invoice)||!name||!mobile||!valid(mobile)||!to||!address||!kg||!cash||rest.length)return i+2
 seen.add(invoice)
 try{return parcel({invoice,name,mobile,to,address,kg:+kg,cash:+cash,from:'47',type:'Regular',service:'Regular',mode:'Home',owner:user})}catch{return i+2}
 })
 let errors=list.filter(Number.isInteger)
 if(errors.length){preview.textContent=t('Invalid rows: ','ভুল সারি: ')+errors.join(', ');return}
 preview.innerHTML=list.map(p=>`<p>${esc(p.invoice)} · ${esc(p.name)} · ${money(p.charge)}</p>`).join('')+btn(t('Confirm import','নিশ্চিত করুন'))
 $('#preview button').onclick=async()=>{db.orders.unshift(...list);await save();go('orders')}
 }catch{preview.textContent=t('Invalid CSV or batch size','ভুল CSV বা সারি সংখ্যা')}
 }
}
function message(ticket){
 let list=ticket?db.tickets:db.messages
 if(ticket&&!own().length){main.innerHTML+=t('Create a parcel first','আগে পার্সেল তৈরি করুন');return}
 main.innerHTML+=box(`<form id="msg">${ticket?sel('Tracking ID','parcel',own().map(p=>p.code)):field(t('Name','নাম'),'name')+field(t('Email','ইমেইল'),'email','email')}${field(t('Message','বার্তা'),'message')+btn(t('Save locally','স্থানীয়ভাবে সংরক্ষণ'))}</form>`)
 if(ticket)list.filter(x=>x.owner===user).forEach(x=>main.innerHTML+=box(esc(x.parcel+' · '+x.message)+' · '+tr(x.status)+(x.status==='Open'?btn(t('Resolve','সমাধান'),'data-resolve="'+x.key+'"'):'')))
 $('#msg').onsubmit=async e=>{e.preventDefault();list.push({...data(e.target),key:id(),owner:user,status:'Open'});await save();render();alert(t('Saved locally only','শুধুমাত্র স্থানীয়ভাবে সংরক্ষিত'))}
 all('[data-resolve]').forEach(b=>b.onclick=async()=>{list.find(x=>x.key===b.dataset.resolve).status='Resolved';await save();render()})
}
function merchant(){
 if(!user)return account()
 main.innerHTML=`<div class="strip"><h2>${esc(db.users.find(u=>u.key===user)?.name)}</h2>${btn(t('Sign out','প্রস্থান'),'id="logout"')}</div><div class="tabs">${nav(tools)}</div>`
 if(route==='send')booking()
 else if(route==='orders')orders()
 else if(route==='wallet')wallet()
 else if(route==='bulk')bulk()
 else if(route==='tickets')message(true)
 else if(route==='risk'){
 main.innerHTML+=box(`<form id="risk">${field(t('Buyer mobile','ক্রেতার ফোন'),'phone')+btn(t('Check','যাচাই'))}</form><p id="result"></p>`)
 $('#risk').onsubmit=e=>{e.preventDefault();let n=data(e.target).phone;if(!valid(n))return bad()
 let a=own().filter(p=>phone(p.mobile)===phone(n)&&['Delivered','Returned'].includes(p.status))
 $('#result').textContent=a.length?['Delivered','Returned'].map(k=>tr(k)+' '+a.filter(p=>p.status===k).length).join(' · '):t('Insufficient history','পর্যাপ্ত তথ্য নেই')}
 }
 else if(route==='api')main.innerHTML+=box(`<h2>${t('API preview','এপিআই নমুনা')}</h2><pre>API Key   sat_demo
Secret    dummy_only
POST /api/v1/parcels
{"to":"47","kg":1,"cash":500}
GET /api/v1/tracking/SAT-2026-1001
Webhook
{"type":"parcel.status_changed","status":"Delivered"}</pre>`)
 else{
 let a=own(),pending=a.filter(p=>!['Delivered','Cancelled','Returned','Returning'].includes(p.status))
 main.innerHTML+=grid([[t('Total parcels','মোট পার্সেল'),a.length],[tr('Delivered'),a.filter(p=>p.status==='Delivered').length],[t('In progress','চলমান'),pending.length],[t('Outstanding COD','বাকি সিওডি'),money(pending.reduce((n,p)=>n+ +p.cash,0))]].map(([k,n])=>box(k+'<h2>'+n+'</h2>')).join(''))
 }
 $('#logout').onclick=()=>{user=localStorage.merchant='';go('home')}
}
function problem(error){
 const messages={
 400:['Check the mobile, password and parcel fields.','মোবাইল, পাসওয়ার্ড ও পার্সেল তথ্য যাচাই করুন।'],
 401:['Sign in again or check your credentials.','মোবাইল ও পাসওয়ার্ড যাচাই করে আবার প্রবেশ করুন।'],
 403:['Access denied.','প্রবেশাধিকার নেই।'],404:['Parcel not found.','পার্সেল পাওয়া যায়নি।'],
 409:['Mobile already registered or parcel status changed. Refresh and try again.','মোবাইল নিবন্ধিত বা পার্সেল অবস্থা বদলেছে। রিফ্রেশ করুন।']}
 return t(...(messages[error.status]||['API unavailable. Check the server and connection.','সার্ভার ও সংযোগ পরীক্ষা করুন।']))
}
const stageLabel=k=>t(...stages[k])
function signIn(){
 const credentials=field(t('Mobile number','মোবাইল নম্বর'),'mobile','tel','required autocomplete="username"')+
 field(t('Password (10–72 bytes)','পাসওয়ার্ড (১০–৭২ বাইট)'),'password','password','required minlength="10" maxlength="72"')
 main.innerHTML=heading(t('Your account','আপনার অ্যাকাউন্ট'))+grid(
 box(`<form id="login"><h2>${t('Sign in','প্রবেশ')}</h2>${credentials}${btn(t('Sign in','প্রবেশ'))}</form>`)+
 box(`<form id="register"><h2>${t('Create account','অ্যাকাউন্ট খুলুন')}</h2>${field(t('Name or business','নাম বা ব্যবসা'),'name')+sel(t('Account type','অ্যাকাউন্টের ধরন'),'role',opt('USER',t('User','ব্যবহারকারী'))+opt('MERCHANT',t('Merchant','মার্চেন্ট')))+credentials+btn(t('Register','নিবন্ধন'))}</form>`))
 all('main form').forEach(f=>f.onsubmit=async ev=>{
 ev.preventDefault()
 const a=data(f)
 a.mobile=phone(a.mobile)
 if(!valid(a.mobile))return bad()
 f.querySelector('button').disabled=true
 try{
 const session=await request('/auth/'+f.id,a,true)
 sessionStorage[authKey]=session.token
 render()
 }catch(e){alert(problem(e))}finally{f.querySelector('button').disabled=false}
 })
}
async function portal(){
 if(!sessionStorage[authKey])return signIn()
 const key=location.hash
 main.innerHTML=box(t('Loading account…','অ্যাকাউন্ট লোড হচ্ছে…'))
 try{
 const me=await request('/me')
 if(location.hash!==key)return
 if(route==='pick'||route==='send'){
 main.innerHTML=''
 booking()
 for(const [k,v] of [['sender',me.displayName],['senderPhone',me.mobile]]){
 const el=$('#book').elements[k];el.value=v;el.readOnly=true
 }
 return
 }
 const admin=me.accountRole==='ADMIN',dealer=me.accountRole==='MERCHANT'
 const [orders,queue,accounts]=await Promise.all([request('/parcels'),dealer&&me.approved?request('/queue'):[],admin?request('/admin/accounts'):[]])
 if(location.hash!==key)return
 function card(p){
 const detail=p.recipient?`<p>${esc(p.senderName)} · ${esc(p.senderMobile)} · ${esc(p.pickup)} → ${esc(p.recipient)} · ${esc(p.recipientMobile)} · ${esc(p.destination)}</p>${tr(p.deliveryMode)} · ${tr(p.deliveryService)} · COD ${money(p.cod)}`:''
 return box(`<strong>${stageLabel(p.stage)}</strong><h3>${zone(p.originZone)} → ${zone(p.targetZone)} · ${tr(p.item)} · ${p.weight} kg</h3>${link('track/'+p.serial,p.serial)}${detail}
 <div class="strip">${actions(p,me).map(s=>btn(stageLabel(s),'data-post="/parcels/'+p.serial+'/'+s+'"')).join(' ')}</div>`)
 }
 main.innerHTML=`<div class="strip"><h2>${esc(me.displayName)} · ${me.accountRole}</h2>${link('pick',t('Send parcel','পার্সেল পাঠান'),'button')}${btn(t('Refresh','রিফ্রেশ'),'id="refresh"')}${btn(t('Sign out','প্রস্থান'),'id="logout"')}</div>`+
 (admin?`<details open><summary>${t('Accounts','অ্যাকাউন্ট')} (${accounts.length})</summary>${accounts.map(a=>box(esc(a.displayName)+' · '+esc(a.mobile)+' · '+a.accountRole+' '+(!a.approved?btn(t('Approve merchant','অনুমোদন'),'data-post="/admin/accounts/'+a.id+'/approve"'):'✓'))).join('')}</details>`:'')+
 (dealer?me.approved?`<h2>${t('Available pickups','পিকআপ অনুরোধ')} (${queue.length})</h2>`+queue.map(p=>card({...p,stage:'REQUESTED'})).join(''):box(t('Awaiting admin approval to accept pickups.','পিকআপ গ্রহণের জন্য অ্যাডমিন অনুমোদনের অপেক্ষায়।')):'')+
 `<h2>${admin?t('All parcels','সকল পার্সেল'):t('My parcels','আমার পার্সেল')} (${orders.length})</h2>`+field(t('Filter by serial','সিরিয়াল অনুসন্ধান'),'serial','search','')+'<div id="records">'+orders.map(card).join('')+'</div>'
 $('[name=serial]').oninput=e=>all('#records article').forEach(el=>el.hidden=!el.querySelector('a').textContent.includes(e.target.value.trim().toUpperCase()))
 $('#refresh').onclick=render
 $('#logout').onclick=()=>{sessionStorage.removeItem(authKey);go('home')}
 all('[data-post]').forEach(b=>b.onclick=async()=>{
 b.disabled=true
 try{await request(b.dataset.post,{})}catch(e){alert(problem(e))}
 render()
 })
 }catch(e){
 if(location.hash!==key)return
 if(e.status===401)return render()
 main.innerHTML=box(problem(e)+btn(t('Retry','আবার চেষ্টা'),'id="retry"'))
 $('#retry').onclick=render
 }
}
async function serverTrace(){
 const serial=code
 main.innerHTML+='<div id="traceResult">…</div>'
 const el=$('#traceResult')
 try{
 const p=await request('/track/'+encodeURIComponent(serial),undefined,true)
 if(!el.isConnected)return
 const path=[D(p.originZone),D(p.targetZone)]
 el.innerHTML=grid(box(`<strong>${esc(p.serial)}</strong><h2>${stageLabel(p.stage)}</h2>${zone(p.originZone)} → ${zone(p.targetZone)}
 ${p.events.map(x=>`<p>● ${stageLabel(x.stage)} · ${new Date(x.time).toLocaleString(bn?'bn-BD':'en-GB')}</p>`).join('')}
 ${btn(t('Copy link','লিংক কপি'),'id="copy"')} ${btn(t('Refresh','রিফ্রেশ'),'id="refresh"')}`)+box(mapbox+t('Illustrative district route','আনুমানিক জেলা রুট')))
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);$('#copy').textContent='✓'}catch{prompt('URL',location.href)}}
 $('#refresh').onclick=render
 initMap()
 if(map){path.forEach(marker);map.fitBounds(L.polyline(path.map(coords),{dashArray:'6 8'}).addTo(map).getBounds(),{maxZoom:12,padding:[25,25]})}
 }catch(e){el.textContent=problem(e)}
}

function render(){
 map?.remove();map=null
 ;[route,code]=(location.hash.slice(1)||'home').split('/')
 document.documentElement.lang=bn?'bn':'en'
 $('header').innerHTML=brand+'<nav>'+nav(pages)+'</nav><div class="actions">'+btn(t('বাংলা','EN'),'id="lang"')+btn(document.documentElement.dataset.theme==='dark'?'☀':'☾','id="theme" aria-label="'+t('Switch theme','থিম পরিবর্তন')+'"')+link('merchant',(online?sessionStorage[authKey]:user)?t('Dashboard','ড্যাশবোর্ড'):t('Sign in','প্রবেশ'),'button')+'</div>'
 $('footer').innerHTML=`<div>© Send And Trace · sendandtrace.com<br>${online?t('API mode · Rates are estimates','এপিআই মোড · চার্জ আনুমানিক'):t('Browser demo only · Use fictional data','ব্রাউজার ডেমো · কাল্পনিক তথ্য ব্যবহার করুন')}</div>${link('privacy',t('Privacy','গোপনীয়তা'))}${link('terms',t('Terms','শর্তাবলি'))}<a href="https://github.com/nuhil/bangladesh-geocode">Geo data</a>`
 $('#lang').onclick=()=>{
 let previousPin=map&&output?.textContent;let values=all('main input:not([type=file]),main select').map(x=>x.value)
 bn=!bn;localStorage.lang=bn?'bn':'en';render()
 all('main input:not([type=file]),main select').forEach((x,i)=>{if(values[i]!=null)x.value=values[i]})
 $('#book')?.dispatchEvent(new Event('input'));$('#find')?.oninput()
 }
 $('#theme').onclick=()=>{let h=document.documentElement;h.dataset.theme=localStorage.theme=h.dataset.theme==='dark'?'light':'dark';$('#theme').textContent=h.dataset.theme==='dark'?'☀':'☾'}
 main.innerHTML=''
 if(online&&(route==='pick'||Object.hasOwn(tools,route)))portal()
 else if(Object.hasOwn(tools,route))merchant()
 else if(route==='coverage')coverage()
 else if(['rates','pick'].includes(route))booking()
 else if(route==='track')track()
 else if(route==='business')main.innerHTML=heading(t('From first order to payout','অর্ডার থেকে পেমেন্ট'))+grid([['Register your shop and pickup address','দোকান ও পিকআপ ঠিকানা নিবন্ধন করুন'],['Check buyer history and import up to 500 orders','ক্রেতার ইতিহাস যাচাই ও ৫০০ অর্ডার আপলোড করুন'],['Track deliveries and returns','ডেলিভারি ও ফেরত ট্র্যাক করুন'],['Review COD and request payouts','সিওডি দেখে পেমেন্ট অনুরোধ করুন']].map((a,i)=>box('<strong>0'+(i+1)+'</strong><h3>'+t(...a)+'</h3>')).join(''))+link('merchant',t('Merchant portal →','মার্চেন্ট পোর্টাল →'),'button')
 else if(route==='contact'){main.innerHTML=heading(t('Contact us','যোগাযোগ'))+t('Hotline and office pending confirmation.','হটলাইন ও অফিসের তথ্য এখনো নিশ্চিত হয়নি।');message(false)}
 else if(route==='about')main.innerHTML=heading(t('About Send And Trace','আমাদের পরিচিতি'))+box(t('We aim to simplify parcel delivery for households and online shops across Bangladesh. This prototype demonstrates pickup, point collection, returns and COD settlement.','বাংলাদেশে পরিবার ও অনলাইন দোকানের জন্য পার্সেল ডেলিভারি সহজ করাই আমাদের লক্ষ্য। এখানে পিকআপ, পয়েন্ট সংগ্রহ, ফেরত ও সিওডির ডেমো দেখুন।'))
 else if(['terms','privacy'].includes(route)){
 main.innerHTML=box(online?t('Accounts and parcel data are stored on the API server. Tracking links share route and status. Map tiles load from OpenStreetMap.','অ্যাকাউন্ট ও পার্সেলের তথ্য সার্ভারে সংরক্ষিত। ট্র্যাকিং লিংকে রুট ও অবস্থা দেখা যায়। মানচিত্র OpenStreetMap থেকে আসে।'):t('Demo only. No real delivery or payment. Orders are stored in this browser. Map tiles load from OpenStreetMap.','শুধু ডেমো। বাস্তব ডেলিভারি বা পেমেন্ট নেই। অর্ডার এই ব্রাউজারে সংরক্ষিত। ম্যাপ OpenStreetMap থেকে আসে।')+btn(t('Reset demo','ডেমো মুছুন'),'id="reset"'))
 if($('#reset'))$('#reset').onclick=()=>{if(confirm(t('Delete demo records?','ডেমো তথ্য মুছবেন?'))){localStorage.removeItem('sat.db');localStorage.removeItem('merchant');location.reload()}}
 }
 else main.innerHTML=home()
 if($('#search'))$('#search').onsubmit=e=>{e.preventDefault();let s=$('#search input').value.trim();try{let url=new URL(s);s=url.origin===location.origin||url.hostname==='sendandtrace.com'?url.hash.split('/')[1]||url.searchParams.get('code')||'':''}catch{}go('track/'+(/^SAT-[\w-]+$/i.test(s)?s.toUpperCase():'invalid'))}
}
document.documentElement.dataset.theme=localStorage.theme==='dark'?'dark':'light'
window.onhashchange=()=>{render();scrollTo(0,0)}
window.onstorage=e=>{if(e.key==='sat.db'&&e.newValue){db=JSON.parse(e.newValue);if(route==='track')render()}}
render()

