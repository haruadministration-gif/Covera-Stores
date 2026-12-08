import{json,get,put,load,session,settle,rid,badOrigin}from'../_lib.js';
const link=(it,id)=>it.stripe+(it.stripe.includes('?')?'&':'?')+'client_reference_id='+id;
export async function onRequestPost({request,env}){if(badOrigin(request))return json({error:'Bad request'},403);
const s=await session(env,request);if(!s)return json({error:'Log in first'},401);
const users=await get(env,'users',[]),me=users.find(u=>u.id===s.id);if(!me||me.banned)return json({error:'Not allowed'},403);
const b=await request.json().catch(()=>({})),st=await load(env),admin=!!s.admin;
if(b.op==='create'||b.op==='gen'){const it=st.items.find(i=>i.id===b.item);if(!it)return json({error:'Item not found'},404);
if(it.ends&&it.ends<Date.now())return json({error:'This item has ended'},400);
const gen=b.op==='gen';if(gen&&!admin)return json({error:'Admins only'},403);
const method=gen||b.method!=='robux'?'stripe':'robux';
if(method==='stripe'&&!it.stripe)return json({error:'Stripe link not set up for this item'},400);
if(method==='robux'&&!(it.rbx&&it.dev))return json({error:'Robux is not available for this item'},400);
const orders=await get(env,'orders',[]),o={id:rid(),item:it.id,user:gen?null:me.name,uid:gen?null:me.id,method,status:method==='robux'?'hold':'pending',t:Date.now()};
if(method==='stripe')o.url=link(it,o.id);orders.push(o);await put(env,'orders',orders.slice(-2000));return json({id:o.id,url:o.url})}
if(b.op==='status'){if(!admin)return json({error:'Admins only'},403);if(!['paid','hold','given'].includes(b.to))return json({error:'Bad status'},400);
const o=await settle(env,b.id,b.to);return o?json({ok:1}):json({error:'Order not found'},404)}
return json({error:'Unknown action'},400)}
