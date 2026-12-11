/* Display-only header normalization. The original learning content remains unchanged. */
(()=>{
"use strict";
const url=new URL("lesson-header-metadata.json?v=4",document.currentScript.src);
let pending;
const registry=()=>pending||(pending=fetch(url,{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("Metadata unavailable");return r.json()}).then(d=>d.byId||{}).catch(()=>({})));
const clean=s=>String(s||"").replace(/\s+/g," ").trim();
const norm=s=>clean(s).normalize("NFKC").toLowerCase().replace(/&/g," and ").replace(/[’']/g,"").replace(/[^a-z0-9]+/g," ").trim();
const subjectKey=s=>({"backend development":"backend","full stack development":"full stack","frontend development":"frontend","ai engineering":"ai engineer"}[norm(s)]||norm(s));
const idRe=/\b[A-Z][A-Z0-9]{0,11}[-\u2010\u2011]\s*\d{1,7}\b/;
const levelRe=/\b(?:beginner|intermediate|advanced|expert|foundational|introductory)\b/i;
const countRe=/\b(\d{1,3})\s+(?:static\s+)?idea\s+cards?\b/i;
const idClean=s=>clean(s).replace(/[\u2010\u2011]/g,"-").replace(/\s+/g,"");
function style(n,values){for(const [k,v] of Object.entries(values))n.style.setProperty(k,v,"important");}
// Match only complete, compact header metadata; never remove teaching prose.
function metadataMatcher(record,lesson){
 const compact=s=>norm(s).replace(/\s/g,"");
 const tokens=[record.id,record.subject,record.level,lesson.subject,subjectKey(record.subject),subjectKey(lesson.subject),"beginner","intermediate","advanced","expert","foundational","introductory"].map(compact).filter(Boolean);
 const esc=s=>s.replace(/[.*+?^$()|[\]\\]/g,"\\$&");
 const pattern=new RegExp("^(?:"+[...new Set(tokens)].sort((a,b)=>b.length-a.length).map(esc).concat(["\\d{1,3}(?:static)?ideacards?"]).join("|")+")+$","i");
 return t=>{const v=compact(t);return !!v&&pattern.test(v);};
}
function getMeta(h,record,lesson){
 const isMeta=metadataMatcher(record,lesson),nodes=[];
 let cur=h;
 for(let depth=0;cur&&cur!==h.ownerDocument.body&&depth<8;depth++,cur=cur.parentElement){
  for(let n=cur.nextElementSibling;n;n=n.nextElementSibling){
   if(n.matches("script,style,template"))continue;
   const t=clean(n.textContent);
   if(!t){if(n.querySelector("svg,img,canvas,video,iframe,input,button"))return nodes;continue;}
   if(t.length>290||n.matches("h1,h2,h3,h4,article,figure,svg,pre,code")||n.querySelector("h1,h2,h3,h4,article,figure,pre,code,img,canvas,video,iframe,input,button,svg text"))return nodes;
   if(!isMeta(t))return nodes;
   nodes.push(n);
  }
 }
 return nodes;
}
function match(all,lesson){if(Object.prototype.hasOwnProperty.call(all,lesson.id))return all[lesson.id];const ms=Object.values(all).filter(x=>norm(x.title)===norm(lesson.title)&&subjectKey(x.subject)===subjectKey(lesson.subject));return ms.length===1?ms[0]:null;}
function ensureResponsiveGrid(doc){
 if(!doc?.head||doc.getElementById("gs-responsive-grid-fix"))return;
 const sheet=doc.createElement("style");sheet.id="gs-responsive-grid-fix";sheet.textContent="@media (max-width: 1024px), (hover: none) and (pointer: coarse) {\n.cge-answer [data-d-component=\"grid\"]:not([data-cge-responsive-grid=\"true\"]) { width:100%!important; max-width:100%!important; min-width:0!important; box-sizing:border-box!important; grid-template-columns:minmax(0,1fr)!important; grid-auto-columns:minmax(0,1fr)!important; grid-template-rows:none!important; grid-template-areas:none!important; grid-auto-rows:auto!important; grid-auto-flow:row!important; height:auto!important; min-height:0!important; max-height:none!important; }\n.cge-answer [data-d-component=\"grid\"]:not([data-cge-responsive-grid=\"true\"]) > :not(svg) { grid-area:auto!important; width:auto!important; max-width:100%!important; min-width:0!important; box-sizing:border-box!important; height:auto!important; }\n}";doc.head.append(sheet);
}
async function apply(doc,lesson){
 ensureResponsiveGrid(doc);
 if(!doc?.body||!lesson)return false;
 const h=[...doc.querySelectorAll("main h1,article h1,body h1")].find(n=>!n.closest("svg,nav,aside,template")&&clean(n.textContent));if(!h)return false;
 if(h.getAttribute("data-gs-header-clean")==="true")return true;
 const all=await registry();
 if(h.getAttribute("data-gs-header-clean")==="true")return true;
 const r=match(all,lesson)||((lesson.id&&lesson.title&&lesson.subject)?lesson:null);if(!r)return false;
 const original=clean(h.textContent);
 if(!all[lesson.id]&&!norm(original).includes(norm(r.title))&&idClean(original.match(idRe)?.[0])!==r.id)return false;
 // The registry, syllabus IDs, navigation, and original HTML remain intact.
 doc.getElementById("gs-standard-lesson-metadata")?.remove();
 const nodes=getMeta(h,r,lesson);
 for(const n of nodes){
  let parent=n.parentElement;n.remove();
  // Remove only emptied metadata wrappers, not general layout or lesson content.
  while(parent&&parent!==doc.body&&!parent.contains(h)&&!clean(parent.textContent)&&!parent.querySelector("svg,img,canvas,video,iframe,input,button,script,style,template")&&!parent.matches("main,article,section,header,nav,aside")){
   const outer=parent.parentElement;parent.remove();parent=outer;
  }
 }
 h.textContent=r.title.replace(/\s*[—–-]\s*Recreating the idea\s*$/i,"")+" — Recreating the idea";
 h.setAttribute("data-gs-lesson-title","true");
 h.setAttribute("data-gs-header-clean","true");
 const flow={position:"static",float:"none",flex:"0 0 auto",height:"auto","min-height":"0","max-height":"none","block-size":"auto","min-block-size":"0","max-block-size":"none",overflow:"visible","min-width":"0","max-width":"100%"};
 style(h,{...flow,display:"block",width:"auto","white-space":"normal","overflow-wrap":"anywhere","word-break":"normal","font-family":"system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif","font-size":"clamp(23px,5vw,34px)","font-weight":"650","line-height":"1.25","letter-spacing":"-.025em",margin:"0 0 12px",padding:"0",background:"transparent"});
 // Saved snapshots can fix the title-only wrapper to the old height.
 for(let n=h.parentElement,depth=0;n&&n!==doc.body&&depth<6;n=n.parentElement,depth++){
  if(clean(n.textContent)!==clean(h.textContent)||n.querySelector("svg,img,canvas,video,iframe,input,button,article,pre"))break;
  if(n.matches("main,article,section"))break;
  style(n,{...flow,"margin-bottom":"0","padding-bottom":"0","row-gap":"0"});
 }
 return true;
}
window.gsLessonHeader={apply};
})();
