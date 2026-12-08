import{json,get,put,load,settle,rid,eq}from'../_lib.js';
export async function onRequestPost({request,env}){if(!env.ROBUX_SECRET||!eq(request.headers.get('x-secret')||'',env.ROBUX_SECRET))return json({error:'forbidden'},403);
const b=await request.json().catch(()=>({})),uid=String(b.userId||''),pid=String(b.productId||''),st=await load(env),it=st.items.find(i=>i.dev&&String(i.dev)===pid);
if(!it)return json({error:'unknown product'},404);
const orders=await get(env,'orders',[]);let o=orders.filter(x=>x.uid===uid&&x.item===it.id&&x.method==='robux'&&x.status==='hold').pop();
if(!o){const u=(await get(env,'users',[])).find(x=>x.id===uid);o={id:rid(),item:it.id,user:u?u.name:'ID '+uid,uid,method:'robux',status:'hold',t:Date.now()};orders.push(o);await put(env,'orders',orders)}
await settle(env,o.id,'paid');return json({ok:1,order:o.id})}
