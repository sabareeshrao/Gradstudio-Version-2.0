/* Apply on playground subject pages only. Reuse published artwork and preserve syllabus content. */
(()=>{
"use strict";
const main=document.querySelector("main"),path=location.pathname;
if(!main||! /\/subjects\/(artificial-intelligence|non-artificial-intelligence)\/[^/]+\/(?:index\.html)?$/.test(path)||main.querySelector(".gs-subject-art-grid"))return;
const rows=[...main.querySelectorAll(".section")].filter(row=>!row.parentElement.closest(".section"));
if(!rows.length)return;
const byId=new Map();
for(const row of rows){const scope=row.tagName==="DETAILS"?(row.querySelector(":scope > summary")||row):row;const id=[...scope.querySelectorAll(".id")].map(n=>n.textContent.trim()).find(x=>/^SEC-\d+$/.test(x));if(id)byId.set(id,row);}
if(!byId.size)return;
const galleryURL=new URL("thumbnails/index.html",location.href),galleryDir=new URL("./",galleryURL);
const title=document.querySelector("main h1")?.textContent.trim()||"Subject";
function makeGrid(){const grid=document.createElement("div");grid.className="gs-subject-art-grid";grid.setAttribute("role","group");grid.setAttribute("aria-label",title+" section thumbnails");return grid;}
function safeSrc(value){try{const u=new URL(value,galleryURL);if(u.origin!==location.origin||!u.pathname.startsWith(galleryDir.pathname)||!/\.svg$/i.test(u.pathname)||/domain-cover\.svg$/i.test(u.pathname))return null;return u;}catch{return null}}
function buildCard(id,entry,row,detail){const link=document.createElement("a"),img=document.createElement("img");link.className="gs-subject-art-card";link.href=detail?"#gs-subject-"+id:entry.url.href;link.setAttribute("aria-label",entry.title+(detail?" — open chapters":" — open section artwork"));img.src=entry.url.href;img.alt=entry.title;img.width=720;img.height=405;img.decoding="async";img.loading="lazy";link.append(img);if(detail){link.addEventListener("click",event=>{if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0)return;event.preventDefault();row.open=true;row.scrollIntoView({block:"start"});row.querySelector(":scope > summary")?.focus({preventScroll:true});});}return {link,img};}
function mount(entries){
 const matches=[...byId].filter(([id])=>entries.has(id));if(!matches.length)return;
 const allPending=[...byId.values()].every(row=>row.tagName!=="DETAILS"&&!row.matches("a")&&!row.querySelector("a,button"));
 const sameParent=rows.every(row=>row.parentElement===rows[0].parentElement);
 const grid=makeGrid(), first=rows[0];first.before(grid);
 if(allPending&&sameParent){
  // Move the real existing rows, rather than replacing them. Existing search keeps its original references.
  for(const [id,row] of byId){grid.append(row);const entry=entries.get(id);if(!entry)continue;const original=document.createElement("div");original.className="gs-subject-art-original";while(row.firstChild)original.append(row.firstChild);row.append(original);const {link,img}=buildCard(id,entry,row,false);row.prepend(link);row.classList.add("gs-subject-art-ready");img.addEventListener("error",()=>{link.remove();row.classList.remove("gs-subject-art-ready");original.replaceWith(...original.childNodes);},{once:true});}
 }else{
  // Allocated curriculum: visual index opens the corresponding existing chapter accordion.
  const controls=document.createElement("a");controls.className="gs-subject-art-list-link";controls.href=galleryURL.href;controls.textContent="Full section artwork gallery ↗";grid.before(controls);
  for(const [id,row] of matches){const detail=row.tagName==="DETAILS";if(detail){if(!row.id)row.id="gs-subject-"+id;row.classList.add("gs-subject-art-detail-target");}
   const {link,img}=buildCard(id,entries.get(id),row,detail);if(detail)link.href="#"+row.id;else if(row.matches("a"))link.href=row.href;else {const existing=row.querySelector("a[href]");if(existing)link.href=existing.href;}
   link.hidden=row.hidden;grid.append(link);img.addEventListener("error",()=>link.remove(),{once:true});
   new MutationObserver(()=>{link.hidden=row.hidden;}).observe(row,{attributes:true,attributeFilter:["hidden"]});
  }
 }
}
fetch(galleryURL.href,{cache:"no-cache"}).then(response=>{if(!response.ok)throw Error("No published section artwork");return response.text()}).then(html=>{
 const doc=new DOMParser().parseFromString(html,"text/html"),entries=new Map();
 for(const img of doc.querySelectorAll("figure img[src], .grid img[src], img[src*='sections/']")){const url=safeSrc(img.getAttribute("src"));if(!url)continue;const id=img.closest("figure")?.id?.match(/^SEC-\d+$/)?.[0]||url.pathname.match(/SEC-\d+/i)?.[0]?.toUpperCase();if(!id||!byId.has(id)||entries.has(id))continue;const row=byId.get(id);const heading=(row.tagName==="DETAILS"?row.querySelector(":scope > summary strong"):row.querySelector("strong"));entries.set(id,{url,title:img.alt||heading?.textContent.trim()||id});}
 mount(entries);
}).catch(()=>{/* Unpublished subjects retain their original syllabus. */});
})();
