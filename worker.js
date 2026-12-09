// Cloudflare Worker: keeps your API key off the browser.
// Deploy: wrangler deploy, then: wrangler secret put ANTHROPIC_API_KEY
export default{async fetch(req,env){
const cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'POST,OPTIONS'};
if(req.method=='OPTIONS')return new Response(null,{headers:cors});
const{system,user}=await req.json();
const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'x-api-key':env.ANTHROPIC_API_KEY,'anthropic-version':'2023-06-01','content-type':'application/json'},body:JSON.stringify({model:'claude-sonnet-5-5',max_tokens:2000,system,messages:[{role:'user',content:String(user).slice(0,6000)}]})});
const j=await r.json();
return new Response(JSON.stringify({text:j.content?.[0]?.text||''}),{status:r.ok?200:502,headers:{...cors,'content-type':'application/json'}})}}
