import{json}from'../_lib.js';
export async function onRequestPost(){return json({ok:1},200,{'Set-Cookie':'cs=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0'})}
