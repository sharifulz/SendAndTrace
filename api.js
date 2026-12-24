// Local web servers use the developer API. Hosted copies use the deployment endpoint.
export const online=location.protocol!=='file:' && !new URLSearchParams(location.search).has('demo')
export const baseURL='https://samiulenterprise.com:9292/api'
export const authKey='sat.jwt.'+baseURL

export async function request(path,body,anonymous=false){
 const headers={}
 if(!anonymous && sessionStorage[authKey])headers.Authorization='Bearer '+sessionStorage[authKey]
 if(body!==undefined)headers['Content-Type']='application/json'
 const result=await fetch(baseURL+path,{method:body===undefined?'GET':'POST',headers,
    body:JSON.stringify(body),cache:'no-store',signal:AbortSignal.timeout(15000)})
 if(!result.ok){
   if(result.status===401&&!anonymous)sessionStorage.removeItem(authKey)
   throw Object.assign(new Error('HTTP '+result.status),{status:result.status})
 }
 const envelope=await result.json()
 if(envelope.success!==true||envelope.status!==result.status||!('data' in envelope)){
   throw new Error('Invalid API response')
 }
 return envelope.data
}

export const stages={
 REQUESTED:['Awaiting merchant','মার্চেন্টের অপেক্ষায়'],ACCEPTED:['Accepted','গৃহীত'],
 PICKED_UP:['Picked up','সংগৃহীত'],AT_HUB:['At hub','হাবে'],
 OUT_FOR_DELIVERY:['Out for delivery','ডেলিভারির পথে'],READY_FOR_COLLECTION:['Ready for collection','সংগ্রহের জন্য প্রস্তুত'],
 DELIVERED:['Delivered','ডেলিভারি সম্পন্ন'],CANCELLED:['Cancelled','বাতিল'],
 RETURNING:['Returning','ফেরত পথে'],RETURNED:['Returned','ফেরত এসেছে']
}
export function actions(p,me){
 if(p.stage==='REQUESTED')return [me.id===p.senderId?'CANCELLED':'ACCEPTED',...(me.accountRole==='ADMIN'&&me.id!==p.senderId?['CANCELLED']:[])]
 if(me.accountRole!=='ADMIN'&&p.merchantId!==me.id)return []
 return ({
  ACCEPTED:['PICKED_UP','CANCELLED'],PICKED_UP:['AT_HUB','RETURNING'],
  AT_HUB:[p.deliveryMode==='Point'?'READY_FOR_COLLECTION':'OUT_FOR_DELIVERY','RETURNING'],
  READY_FOR_COLLECTION:['DELIVERED','RETURNING'],OUT_FOR_DELIVERY:['DELIVERED','RETURNING'],RETURNING:['RETURNED']
 })[p.stage]||[]
}

