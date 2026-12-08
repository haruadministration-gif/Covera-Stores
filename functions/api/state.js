import{json,get,put,load,session,badOrigin}from'../_lib.js';
async function ctx(env,req){const s=await session(env,req);if(!s)return{};const users=await get(env,'users',[]),me=users.find(u=>u.id===s.id);if(!me||me.banned)return{};return{me,users,admin:!!s.admin}}
export async function onRequestGet({request,env}){const st=await load(env),c=await ctx(env,request),pub={items:st.items,ranks:st.ranks,ann:st.ann,guides:st.guides};
if(!c.me)return json({...pub,me:null,users:[],orders:[],notes:[],admin:false});
return json({...pub,me:{name:c.me.name},admin:c.admin,users:c.admin?c.users:[c.me],orders:c.admin?await get(env,'orders',[]):[],notes:c.admin?st.notes:st.notes.filter(n=>n.to===c.me.name)})}
export async function onRequestPut({request,env}){if(badOrigin(request))return json({error:'Bad request'},403);
const c=await ctx(env,request);if(!c.admin)return json({error:'Admins only'},403);
const b=await request.json().catch(()=>null);if(!b)return json({error:'Bad data'},400);const st=await load(env);
for(const k of['items','ranks','ann','guides','notes'])if(Array.isArray(b[k]))st[k]=b[k].slice(0,500);
await put(env,'state',st);
if(Array.isArray(b.users)){const us=await get(env,'users',[]);for(const x of b.users){const u=us.find(y=>y.id===x.id);if(u){u.rank=String(x.rank||'');u.banned=x.banned?1:0}}await put(env,'users',us)}
return json({ok:1})}
