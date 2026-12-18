/* GradStudio full-site development router. Only /site/ is intercepted. */
const scope = new URL(self.registration.scope);
const site = new URL('site/', scope);
const original = new URL('../../../', scope);
const prefix = site.pathname;
const sourcePrefix = original.pathname;
importScripts(new URL('subject-overview-routes.js?v=2',scope).href);
self.addEventListener('install', e => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const isolateStorage = `<script id="gs-dev-storage">(()=>{try{const p=Storage.prototype,g=p.getItem,s=p.setItem,r=p.removeItem,k=p.key;const prefix='gs-dev:';const key=x=>{x=String(x);return x.startsWith('gradstudio-playground-')||x.startsWith(prefix)?x:prefix+x};const scoped=x=>x&&(x.startsWith(prefix)||x.startsWith('gradstudio-playground-'));p.getItem=function(x){return g.call(this,key(x))};p.setItem=function(x,y){return s.call(this,key(x),y)};p.removeItem=function(x){return r.call(this,key(x))};p.clear=function(){const keys=[];for(let i=0;i<this.length;i++){const x=k.call(this,i);if(scoped(x))keys.push(x)}for(const x of keys)r.call(this,x)};}catch(e){console.warn('Playground storage isolation:',e)}})();</script>`;
/* UI-08: loading paint only, scoped to existing artwork and subject loading states. */
const ui08 = `<style id="gs-dev-ui08-skeleton">
img.gs-ui08-pending{background-color:#e9e9eb;background-image:linear-gradient(110deg,transparent 25%,rgba(255,255,255,.45) 47%,transparent 69%);background-size:220% 100%;animation:gs-ui08-loading 1.5s ease-in-out infinite}
#workspace-loading.gs-ui08-pending:not([hidden])::after{content:"";display:block;width:min(100%,420px);height:48px;margin-top:14px;border-radius:8px;background:linear-gradient(110deg,#eee 25%,#f7f7f7 47%,#eee 69%);background-size:220% 100%;animation:gs-ui08-loading 1.5s ease-in-out infinite}
@keyframes gs-ui08-loading{from{background-position:100% 0}to{background-position:-100% 0}}
@media(prefers-reduced-motion:reduce){img.gs-ui08-pending,#workspace-loading.gs-ui08-pending::after{animation:none;background-image:none;background-color:#e9e9eb}}
</style><script id="gs-dev-ui08-skeleton-js">
(()=>{const selector=".explore-thumb img,.explore-thumb:is(img),.section-card img,.hero-live-copy+img,.hero.gs-hero-ui03>img,.fan-card img,.cinema-motion-card img,.subject img,.eng-card img,.eng-fan-card img,.eng-full-card img,.eng-cloud-card img,.fw-poster img,.fw-detail-card img,.hw22-card img,#overview img.cover";
const tracked=new WeakSet();function sync(img){img.classList.toggle("gs-ui08-pending",!img.complete&&Boolean(img.getAttribute("src")||img.getAttribute("srcset")))}
function watch(img){if(!tracked.has(img)){tracked.add(img);img.addEventListener("load",()=>img.classList.remove("gs-ui08-pending"));img.addEventListener("error",()=>img.classList.remove("gs-ui08-pending"))}sync(img)}
function scan(node){if(node.nodeType!==1)return;if(node.matches(selector))watch(node);node.querySelectorAll(selector).forEach(watch)}
function start(){scan(document.body);const loading=document.getElementById("workspace-loading");if(loading){const update=()=>loading.classList.toggle("gs-ui08-pending",!loading.hidden&&/^Loading subject/.test(loading.textContent));update();new MutationObserver(update).observe(loading,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:["hidden"]})}
new MutationObserver(records=>{for(const m of records){if(m.type==="attributes"){if(m.target.matches(selector))watch(m.target)}else m.addedNodes.forEach(scan)}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["src","srcset"]})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
})();
</script>`;
function ui08For(path,request){return request.mode==='navigate'&&request.destination==='document'&&/^(?:templates\/homepage-coverflow\/index\.html|subjects\/(?:explore-intelligence|explore-engineering|learning\/workspace)\/index\.html|subjects\/artificial-intelligence\/machine-learning\/sections\.html)$/.test(path)?ui08:'';}
/* UI-09: one gentle entrance per section heading; never hide content or animate carousels. */
const ui09 = `<style id="gs-dev-ui09-entrance">
@keyframes gs-ui09-enter{from{translate:0 4px}to{translate:0 0}}
@media(prefers-reduced-motion:no-preference){.gs-ui09-enter{animation:gs-ui09-enter 220ms cubic-bezier(.22,.72,.25,1) both}}
</style><script id="gs-dev-ui09-entrance-js">
(()=>{function start(){if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const selectors="#explore-now > h2,#explore-title,#gs-depth-title,#join-title,#showcase-title,.collection .sectionhead";const nodes=[...document.querySelectorAll(selectors)];const observer=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting)continue;observer.unobserve(e.target);e.target.classList.add("gs-ui09-enter");e.target.addEventListener("animationend",()=>e.target.classList.remove("gs-ui09-enter"),{once:true})}},{threshold:.2});nodes.forEach(n=>observer.observe(n))}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start()})();
</script>`;
function ui09For(path,request){return request.mode==='navigate'&&request.destination==='document'&&/^(?:templates\/homepage-coverflow\/index\.html|subjects\/explore-(?:intelligence|engineering)\/index\.html)$/.test(path)?ui09:'';}
/* UI-11/12/13: local personal library, top-level discovery and subject pages only. */
function personalLibraryFor(path,request){
 if(request.mode!=='navigate'||request.destination!=='document')return '';
 if(!/^(?:templates\/homepage-coverflow\/index\.html|subjects\/learning\/(?:workspace|topic-workspace)\/index\.html|subjects\/(?:artificial-intelligence|non-artificial-intelligence)\/[^/]+\/(?:index|sections)\.html)$/.test(path))return '';
 const css=new URL('templates/homepage-coverflow/personal-library-ui11-13.css?v=account-3',site).href;
 const js=new URL('templates/homepage-coverflow/personal-library-ui11-13.js?v=account-4',site).href;
 return '<link id="gs-dev-personal-library-css" rel="stylesheet" href="'+css+'"><script id="gs-dev-personal-library-js" src="'+js+'"><'+'/script>';
}
/* Shared subject section artwork (development namespace only). */
function subjectArtworkFor(path,request){
 if(request.mode!=='navigate'||request.destination!=='document'||!/^subjects\/(?:artificial-intelligence|non-artificial-intelligence)\/[^/]+\/index\.html$/.test(path))return '';
 const css=new URL('templates/homepage-coverflow/subject-section-artwork.css?v=3',site).href;
 const js=new URL('templates/homepage-coverflow/subject-section-artwork.js?v=5',site).href;
 return '<link id="gs-subject-art-css" rel="stylesheet" href="'+css+'"><script id="gs-subject-art-js" defer src="'+js+'"><'+'/script>';
}
/* Grid / Vertical is a presentation-only preference for section overviews. */
function sectionViewFor(path,request){
 if(request.mode!=='navigate'||request.destination!=='document')return '';
 if(!/^subjects\/(?:index\.html|learning\/workspace\/index\.html|(?:artificial-intelligence|non-artificial-intelligence)\/[^/]+\/(?:index|sections)\.html)$/.test(path))return '';
 const css=new URL('templates/homepage-coverflow/section-view.css?v=4',site).href;
 const js=new URL('templates/homepage-coverflow/section-view.js?v=nlp-1',site).href;
 return '<link id="gs-section-view-css" rel="stylesheet" href="'+css+'"><script id="gs-section-view-js" defer src="'+js+'"><'+'/script>';
}
/* Subject introductions are scoped to overview pages, never embedded lessons. */
function subjectIntroductionFor(path,request){
 if(request.mode!=='navigate'||request.destination!=='document'||!/^subjects\/(?:index\.html|learning\/workspace\/index\.html|(?:artificial-intelligence|non-artificial-intelligence)\/[^/]+\/(?:index|sections)\.html)$/.test(path))return '';
 const js=new URL('templates/homepage-coverflow/subject-introductions.js?v=1',site).href;
 return '<style id="gs-subject-introduction-css">#overview #subject-id,header.hero .eyebrow,.gs-subject-hero .gs-subject-eyebrow{display:none!important}.gs-subject-introduction{margin:12px 0 16px;max-width:570px}.gs-subject-intro-copy{font:inherit;font-size:15px;line-height:1.65;overflow-wrap:break-word;color:inherit;opacity:.82}.gs-wikipedia-chip{display:inline-flex;align-items:center;min-height:32px;margin-top:12px;padding:5px 11px;box-sizing:border-box;border:1px solid currentColor;border-color:color-mix(in srgb,currentColor 22%,transparent);border-radius:999px;font-size:12px;line-height:1.3;font-weight:550;color:inherit;text-decoration:none;background:color-mix(in srgb,currentColor 4%,transparent)}.gs-wikipedia-chip:hover{background:color-mix(in srgb,currentColor 9%,transparent)}.gs-wikipedia-chip:focus-visible{outline:2px solid currentColor;outline-offset:3px}.missing-detail .gs-subject-introduction{max-width:650px}@media(max-width:760px){.gs-subject-introduction{margin:7px 0 10px}.gs-subject-intro-copy{font-size:13px;line-height:1.5}.gs-wikipedia-chip{min-height:36px;margin-top:8px}}</style><script id="gs-subject-introduction-js" defer src="'+js+'"><'+'/script>';
}
/* Route known legacy missing-subject hashes without affecting catalog layouts. */
function subjectOverviewLinksFor(path,request){
 if(request.mode!=='navigate'||request.destination!=='document'||!(/^(?:templates\/homepage-coverflow\/index\.html|subjects\/(?:index\.html|explore-(?:intelligence|engineering)\/index\.html))$/.test(path)))return '';
 return '<script defer src="'+new URL('subject-overview-routes.js?v=2',scope).href+'"><'+'/script><script defer src="'+new URL('subject-overview-links.js?v=2',scope).href+'"><'+'/script>';
}
function rewrite(text){return text.split(sourcePrefix).map((part,i)=>i===0?part:part.startsWith('subjects/learning/playground/')?sourcePrefix+part:prefix+part).join('');}
function mime(path){if(path.endsWith('.html'))return 'text/html; charset=utf-8';if(path.endsWith('.js'))return 'text/javascript; charset=utf-8';if(path.endsWith('.css'))return 'text/css; charset=utf-8';if(path.endsWith('.json'))return 'application/json; charset=utf-8';return '';}
async function read(url,request){const h=new Headers();if(request.headers.has('range'))h.set('range',request.headers.get('range'));return fetch(url,{credentials:'same-origin',cache:'no-cache',headers:h});}
async function serve(request){
 const u=new URL(request.url),rel=u.pathname.slice(prefix.length);
 if(!rel||rel.endsWith('/')){}else if(request.mode==='navigate'&&!rel.split('/').pop().includes('.')){u.pathname+='/';return Response.redirect(u.href,302);}
 const path=(!rel||rel.endsWith('/'))?rel+'index.html':rel;
 // Version 1 is the common overview. Published chapter and section deep links retain their original workspaces.
 if(request.mode==='navigate'&&request.destination==='document'){
  const slug=gsSubjectOverviewRoutes.fromPath(path,u.searchParams);
  if(slug){const target=new URL('templates/subject-overview/index.html',site);target.searchParams.set('subject',slug);if(u.searchParams.has('q'))target.searchParams.set('q',u.searchParams.get('q'));return Response.redirect(target.href,302);}
 }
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
   if(/<head(?:\s[^>]*)?>/i.test(html))html=html.replace(/<head(?:\s[^>]*)?>/i,m=>m+isolateStorage);
   else html=isolateStorage+html;
   // View mode is top-level only; embedded lessons and laptop previews retain their own viewport.
   if(request.mode==='navigate'&&request.destination==='document'&&path!=='templates/subject-overview/index.html'&&!html.includes('id="gs-dev-viewport-mode"')){
    const viewTag='<script id="gs-dev-viewport-mode" src="'+new URL('viewport-mode.js?v=5',scope).href+'"><'+'/script>';
    const viewport=/<meta\b[^>]*\bname\s*=\s*["']viewport["'][^>]*>/i;
    if(viewport.test(html))html=html.replace(viewport,m=>m+viewTag);
    else html=html.replace(/<head(?:\s[^>]*)?>/i,m=>m+'<meta name="viewport" content="width=device-width, initial-scale=1">'+viewTag);
   }
   const compactMobile=request.mode==='navigate'&&request.destination==='document'&&/^(?:templates\/homepage-coverflow\/index\.html|subjects\/(?:learning\/(?:workspace|topic-workspace)\/index\.html|(?:artificial-intelligence|non-artificial-intelligence)\/[^/]+\/(?:index|sections)\.html|library\/index\.html|explore-(?:intelligence|engineering)\/index\.html))$/.test(path)?'<link rel="stylesheet" id="gs-mobile-compact-css" href="'+new URL('templates/homepage-coverflow/mobile-compact.css?v=6',site).href+'">':'';
   const loadingUI=ui08For(path,request)+ui09For(path,request)+personalLibraryFor(path,request)+subjectArtworkFor(path,request)+sectionViewFor(path,request)+compactMobile+subjectIntroductionFor(path,request)+subjectOverviewLinksFor(path,request);
   if(loadingUI)html=/<\/head\s*>/i.test(html)?html.replace(/<\/head\s*>/i,m=>loadingUI+m):loadingUI+html;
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