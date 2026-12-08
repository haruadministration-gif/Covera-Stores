import{json,get,load,settle,hmacHex,eq}from'../_lib.js';
export async function onRequestPost({request,env}){const raw=await request.text(),h=request.headers.get('stripe-signature')||'',parts=h.split(',').map(x=>x.split('=')),t=(parts.find(x=>x[0]==='t')||[])[1],v1=parts.filter(x=>x[0]==='v1').map(x=>x[1]);
if(!t||!env.STRIPE_WEBHOOK_SECRET||Math.abs(Date.now()/1e3-Number(t))>300)return json({error:'bad signature'},400);
const exp=await hmacHex(env.STRIPE_WEBHOOK_SECRET,t+'.'+raw);if(!v1.some(x=>eq(x,exp)))return json({error:'bad signature'},400);
const ev=JSON.parse(raw);
if(ev.type==='checkout.session.completed'||ev.type==='checkout.session.async_payment_succeeded'){const s=ev.data.object;
if(s.payment_status==='paid'&&s.client_reference_id){const o=(await get(env,'orders',[])).find(x=>x.id===s.client_reference_id);
if(o&&o.status==='pending'){const it=(await load(env)).items.find(i=>i.id===o.item),ok=it&&s.currency==='usd'&&s.amount_total===Math.round(it.usd*100);await settle(env,o.id,ok?'paid':'hold')}}}
return json({received:true})}
