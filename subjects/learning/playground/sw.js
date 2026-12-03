/* GradStudio full-site development router. Only /site/ is intercepted. */
const scope = new URL(self.registration.scope);
const site = new URL('site/', scope);
const original = new URL('../../../', scope);
const prefix = site.pathname;
const sourcePrefix = original.pathname;
self.addEventListener('install', e => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const isolateStorage = `<script id="gs-dev-storage">(()=>{try{const p=Storage.prototype,g=p.getItem,s=p.setItem,r=p.removeItem,k=p.key;const prefix='gs-dev:';const key=x=>{x=String(x);return x.startsWith('gradstudio-playground-')||x.startsWith(prefix)?x:prefix+x};const scoped=x=>x&&(x.startsWith(prefix)||x.startsWith('gradstudio-playground-'));p.getItem=function(x){return g.call(this,key(x))};p.setItem=function(x,y){return s.call(this,key(x),y)};p.removeItem=function(x){return r.call(this,key(x))};p.clear=function(){const keys=[];for(let i=0;i<this.length;i++){const x=k.call(this,i);if(scoped(x))keys.push(x)}for(const x of keys)r.call(this,x)};}catch(e){console.warn('Playground storage isolation:',e)}})();</script>`;
/* UI-07: native, same-origin document navigation; no click interception or artificial delays. */
const pageTransition = `<style id="gs-dev-ui07-page-transition">
@media (prefers-reduced-motion: no-preference) {
  @view-transition { navigation: auto; }
  ::view-transition-group(root),
  ::view-transition-old(root),
  ::view-transition-new(root) {
    animation-duration: 180ms;
    animation-timing-function: ease-in-out;
  }
}
</style>`;
function rewrite(text){return text.split(sourcePrefix).map((part,i)=>i===0?part:part.startsWith('subjects/learning/playground/')?sourcePrefix+part:prefix+part).join('');}
function mime(path){if(path.endsWith('.html'))return 'text/html; charset=utf-8';if(path.endsWith('.js'))return 'text/javascript; charset=utf-8';if(path.endsWith('.css'))return 'text/css; charset=utf-8';if(path.endsWith('.json'))return 'application/json; charset=utf-8';return '';}
async function read(url,request){const h=new Headers();if(request.headers.has('range'))h.set('range',request.headers.get('range'));return fetch(url,{credentials:'same-origin',cache:'no-cache',headers:h});}
async function serve(request){
 const u=new URL(request.url),rel=u.pathname.slice(prefix.length);
 if(!rel||rel.endsWith('/')){}else if(request.mode==='navigate'&&!rel.split('/').pop().includes('.')){u.pathname+='/';return Response.redirect(u.href,302);}
 const path=(!rel||rel.endsWith('/'))?rel+'index.html':rel;
 const local=new URL(path,site);local.search=u.search;
 const shared=new URL(path,original);shared.search=u.search;
 try{
  let response=await read(local,request);
  if(response.status===404)response=await read(shared,request);
  const headers=new Headers(response.headers);
  headers.delete('content-encoding');headers.delete('content-length');headers.delete('etag');
  const type=headers.get('content-type')||mime(path);
  if(type)headers.set('content-type',type);
  if(response.ok&&/text\/html/i.test(type)){
   let html=rewrite(await response.text());
   // Opt in only for top-level playground documents. Iframes and lesson assets stay independent.
   const navigationStyle=request.mode==='navigate'&&request.destination==='document'?pageTransition:'';
   if(/<head(?:\s[^>]*)?>/i.test(html))html=html.replace(/<head(?:\s[^>]*)?>/i,m=>m+isolateStorage+navigationStyle);
   else html=isolateStorage+navigationStyle+html;
   return new Response(html,{status:response.status,headers});
  }
  if(response.ok&&/(?:javascript|text\/css)/i.test(type)){
   return new Response(rewrite(await response.text()),{status:response.status,headers});
  }
  if(response.status===204||response.status===304)return new Response(null,{status:response.status,headers});
  return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
 }catch(e){return new Response('Development resource unavailable. Reload to retry.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}
}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method==='GET'&&u.origin===site.origin&&u.pathname.startsWith(prefix))e.respondWith(serve(e.request));});