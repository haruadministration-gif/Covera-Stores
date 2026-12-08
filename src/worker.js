import*as a1 from'./api/login-start.js';import*as a2 from'./api/login-check.js';import*as a3 from'./api/logout.js';import*as a4 from'./api/admin-unlock.js';
import*as a5 from'./api/state.js';import*as a6 from'./api/orders.js';import*as a7 from'./api/stripe-webhook.js';import*as a8 from'./api/robux.js';
const R={'login-start':a1,'login-check':a2,'logout':a3,'admin-unlock':a4,'state':a5,'orders':a6,'stripe-webhook':a7,'robux':a8};
const J=(o,s)=>new Response(JSON.stringify(o),{status:s,headers:{'Content-Type':'application/json'}});
export default{async fetch(request,env){const m=new URL(request.url).pathname.match(/^\/api\/([\w-]+)\/?$/),h=m&&R[m[1]];
if(!h)return J({error:'Not found'},404);
const f=h['onRequest'+request.method[0]+request.method.slice(1).toLowerCase()];if(!f)return J({error:'Method not allowed'},405);
try{return await f({request,env})}catch(e){return J({error:'Server error. Check that the DB binding and secrets are set.'},500)}}};
