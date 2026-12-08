import{json,put,resolve,badOrigin}from'../_lib.js';
export async function onRequestPost({request,env}){if(badOrigin(request))return json({error:'Bad request'},403);
const b=await request.json().catch(()=>({}));let r;try{r=await resolve(String(b.input||'').trim(),b.uid)}catch(e){return json({error:'Could not reach Roblox'},502)}
if(!r)return json({error:'Roblox user not found'},404);
const code='Covera Stores Verification '+String(crypto.getRandomValues(new Uint32Array(1))[0]%1e4).padStart(4,'0');
await put(env,'code:'+r.id,{code,exp:Date.now()+6e5});return json({id:r.id,name:r.name,code})}
