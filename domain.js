export const statuses={
 Review:['Pending','Cancelled','Hold'],Pending:['Picked up','Cancelled','Hold'],
 'Picked up':['At hub','Hold','Returning'],'At hub':['Out for delivery','Ready','Hold','Returning'],
 'Out for delivery':['Delivered','Partial','Hold','Returning'],Ready:['Delivered','Partial','Hold','Returning'],
 Returning:['Returned']
}
export function price(a){
 let same=a.from===a.to, city=a.from==='47',sub=a.from==='sub'
 let base=same?65:city&&a.to==='sub'?100:sub&&a.to==='47'?90:130
 if(a.service==='Express'&&!same)throw Error('Route')
 if(a.type==='Document'&&+a.cash)throw Error('Document')
 if(!(a.kg>=.5&&a.kg<=600&&a.cash>=0&&Number.isFinite(+a.cash)))throw Error('Value')
 let charge=Math.max(a.guest?80:0,base+(a.service==='Express'?45:0)-(a.mode==='Point'?15:0)+20*Math.max(0,Math.ceil(a.kg)-1))
 let fee=Math.round(Math.max(0,a.cash-charge))/100
 return {charge,fee,net:+(a.cash-charge-fee).toFixed(2)}
}
export function csv(s){
 let out=[],r=[],v='',q=false
 for(let i=0;i<s.length;i++){
 let c=s[i]
 if(c==='"'){if(q&&s[i+1]==='"'){v+=c;i++}else q=!q}
 else if(!q&&[',','\n'].includes(c)){r.push(v.trim());v='';if(c==='\n'){if(r.some(Boolean))out.push(r);r=[]}}
 else v+=c
 }
 if(q)throw Error('CSV')
 r.push(v.trim());if(r.some(Boolean))out.push(r)
 return out
}
export const id=()=> 'SAT-'+new Date().getFullYear()+'-'+crypto.randomUUID().slice(0,8).toUpperCase()
export const phone=s=>s.replace(/[০-৯]/g,c=>'০১২৩৪৫৬৭৮৯'.indexOf(c)).replace(/[ -]/g,'').replace(/^\+?88/,'')
export const valid=s=>/^01[3-9]\d{8}$/.test(phone(s))
export const service={
 async load(){return JSON.parse(localStorage.getItem('sat.db')||'null')},
 async save(db){localStorage.setItem('sat.db',JSON.stringify(db))}
}
