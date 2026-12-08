import{json,get,put,sign,cookie,groupAdmin,rbx,badOrigin}from'../_lib.js';
export async function onRequestPost({request,env}){if(badOrigin(request))return json({error:'Bad request'},403);
if(!env.SESSION_SECRET)return json({error:'Server not set up: SESSION_SECRET missing'},500);
const{id}=await request.json().catch(()=>({}));if(!/^\d+$/.test(String(id)))return json({error:'Bad ID'},400);
const c=await get(env,'code:'+id,null);if(!c||!c.code||c.exp<Date.now())return json({error:'Code expired. Go back and start again.'},400);
let u;try{u=await rbx('https://users.roblox.com/v1/users/'+id)}catch(e){return json({error:'Could not reach Roblox'},502)}
if(!(u.description||'').includes(c.code))return json({error:'Code not found in your bio yet. Save your bio and try again.'},400);
const users=await get(env,'users',[]);let me=users.find(x=>x.id===String(id));
if(!me){me={id:String(id),name:u.name,created:Date.now(),banned:0,rank:''};users.push(me)}else me.name=u.name;
if(me.banned)return json({error:'This account is banned'},403);
const admin=await groupAdmin(id);await put(env,'users',users);await put(env,'code:'+id,{code:'',exp:0});
const tok=await sign(env,{id:me.id,name:me.name,admin,exp:Date.now()+6048e5});
return json({ok:1,admin},200,{'Set-Cookie':cookie(tok)})}
