/* Display-only header normalization. The original learning content remains unchanged. */
(()=>{
"use strict";
const url=new URL("lesson-header-metadata.json?v=3",document.currentScript.src);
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
function blocksAfter(h){
 let cur=h;
 for(let depth=0;cur&&depth<7;depth++,cur=cur.parentElement){
  if(cur===h.ownerDocument.body)break;
  const out=[];let n=cur.nextElementSibling;
  while(n&&out.length<6){if(!["SCRIPT","STYLE","TEMPLATE"].includes(n.tagName)&&clean(n.textContent))out.push(n);n=n.nextElementSibling;}
  if(out.length)return out;
 }
 return [];
}
function getMeta(h,record){
 const nodes=[],parts=[];
 for(const n of blocksAfter(h)){
  const t=clean(n.textContent);
  if(t.length>290||n.matches("h1,h2,h3,article,figure,svg,pre")||n.querySelector("h1,h2,h3,article,figure,svg,pre"))break;
  const first=t.split(/[·|]/)[0].trim();
  const startsID=t.startsWith(record.id)&&!/\d/.test(t.charAt(record.id.length))||/^[A-Z][A-Z0-9]{0,11}[-\u2010\u2011]\s*\d+/.test(t);
  const startsSubject=norm(t)===norm(record.subject)||norm(t).startsWith(norm(record.subject)+" ");
  const onlyID=idRe.test(t)&&idClean(t)===idClean(t.match(idRe)[0]);
  const isMeta=onlyID||((startsID||startsSubject||levelRe.test(first)||/^\d+\s+(?:static\s+)?idea cards?\b/i.test(t)||(/^[A-Za-z][\w .&/+()-]{0,55}\s*[·|]/.test(t)&&idRe.test(t)))&&(startsID||idRe.test(t)||levelRe.test(t)||countRe.test(t)));
  if(!isMeta)break;
  nodes.push(n);parts.push(t);
  if(countRe.test(parts.join(" ")))break;
 }
 return {nodes,text:parts.join(" · ")};
}
function match(all,lesson){if(Object.prototype.hasOwnProperty.call(all,lesson.id))return all[lesson.id];const ms=Object.values(all).filter(x=>norm(x.title)===norm(lesson.title)&&subjectKey(x.subject)===subjectKey(lesson.subject));return ms.length===1?ms[0]:null;}
function ensureResponsiveGrid(doc){
 if(!doc?.head||doc.getElementById("gs-responsive-grid-fix"))return;
 const sheet=doc.createElement("style");sheet.id="gs-responsive-grid-fix";sheet.textContent="@media (max-width: 1024px), (hover: none) and (pointer: coarse) {\n.cge-answer [data-d-component=\"grid\"]:not([data-cge-responsive-grid=\"true\"]) { width:100%!important; max-width:100%!important; min-width:0!important; box-sizing:border-box!important; grid-template-columns:minmax(0,1fr)!important; grid-auto-columns:minmax(0,1fr)!important; grid-template-rows:none!important; grid-template-areas:none!important; grid-auto-rows:auto!important; grid-auto-flow:row!important; height:auto!important; min-height:0!important; max-height:none!important; }\n.cge-answer [data-d-component=\"grid\"]:not([data-cge-responsive-grid=\"true\"]) > :not(svg) { grid-area:auto!important; width:auto!important; max-width:100%!important; min-width:0!important; box-sizing:border-box!important; height:auto!important; }\n}";doc.head.append(sheet);
}
async function apply(doc,lesson){
 ensureResponsiveGrid(doc);
 if(!doc?.body||doc.getElementById("gs-standard-lesson-metadata")||!lesson)return false;
 const h=[...doc.querySelectorAll("main h1,article h1,body h1")].find(n=>!n.closest("svg,nav,aside,template")&&clean(n.textContent));if(!h)return false;
 const all=await registry();if(doc.getElementById("gs-standard-lesson-metadata"))return true;
 const r=match(all,lesson);if(!r)return false;
 const original=clean(h.textContent),meta=getMeta(h,r),visibleID=meta.text.match(idRe)?.[0];
 if(!all[lesson.id]&&!norm(original).includes(norm(r.title))&&idClean(visibleID)!==r.id)return false;
 const body=doc.querySelector("main")?.textContent||doc.body.textContent||"";
 const count=meta.text.match(countRe)?.[1]||body.match(/\bIDEA\s+0*1\s*\/\s*(\d{1,3})\b/i)?.[1]||body.match(countRe)?.[1]||null;
 // Only remove compact, recognized metadata blocks, never paragraphs of lesson content.
 for(const n of meta.nodes)n.remove();
 h.textContent=r.title.replace(/\s*[—–-]\s*Recreating the idea\s*$/i,"")+" — Recreating the idea";
 h.setAttribute("data-gs-lesson-title","true");
 // Exported snapshots may lock headings to their original single-line pixel height.
 // Release both physical and logical dimensions so the full wrapped title stays in flow.
 style(h,{display:"block",position:"static",float:"none",flex:"0 0 auto",height:"auto","min-height":"0","max-height":"none","block-size":"auto","min-block-size":"0","max-block-size":"none",overflow:"visible",width:"auto","max-width":"100%","min-width":"0","white-space":"normal","overflow-wrap":"anywhere","word-break":"normal","font-family":"system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif","font-size":"clamp(20px,4.8vw,30px)","font-weight":"650","line-height":"1.3","letter-spacing":"-.025em",margin:"0 0 12px",padding:"0",background:"transparent"});
 const p=doc.createElement("p");p.id="gs-standard-lesson-metadata";p.setAttribute("aria-label","Lesson metadata");
 style(p,{display:"block",position:"static",float:"none",flex:"0 0 auto",height:"auto","min-height":"0","max-height":"none","block-size":"auto","min-block-size":"0","max-block-size":"none",width:"auto","max-width":"100%","min-width":"0",margin:"0 0 20px",padding:"0",border:"0","border-radius":"0","font-family":"system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif","font-size":"clamp(12px,3.6vw,15px)","font-weight":"400","line-height":"1.65","letter-spacing":"normal","white-space":"normal","word-break":"normal","overflow-wrap":"normal",color:"inherit",opacity:".85",background:"transparent","box-shadow":"none"});
 const fields=[r.id,r.subject,r.level];if(count)fields.push(count+" static idea cards");
 fields.filter(Boolean).forEach((v,i)=>{if(i)p.append(doc.createTextNode(" · "));const span=doc.createElement("span");span.textContent=v;style(span,{display:"inline","white-space":i===0?"nowrap":"normal","word-break":"normal","overflow-wrap":"normal",background:"transparent",padding:"0",margin:"0",border:"0","border-radius":"0","font-size":"inherit","font-weight":"inherit",color:"inherit"});if(i===0)span.setAttribute("data-gs-lesson-id",r.id);p.append(span);});
 h.after(p);return true;
}
window.gsLessonHeader={apply};
})();
