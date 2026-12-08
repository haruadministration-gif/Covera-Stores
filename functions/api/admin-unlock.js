import{json,session,sign,cookie,eq,badOrigin}from'../_lib.js';
export async function onRequestPost({request,env}){if(badOrigin(request))return json({error:'Bad request'},403);
const s=await session(env,request);if(!s)return json({error:'Log in first'},401);
const{code}=await request.json().catch(()=>({}));if(!env.ADMIN_CODE||!eq(code||'',env.ADMIN_CODE))return json({error:'Wrong code'},403);
return json({ok:1},200,{'Set-Cookie':cookie(await sign(env,{...s,admin:true,exp:Date.now()+6048e5}))})}
