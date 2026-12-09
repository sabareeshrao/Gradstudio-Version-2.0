/* GradStudio: desktop browsing on phones, native viewport for chapter reading. */
(()=>{"use strict";
const marker="/subjects/learning/playground/site/";
if(window.top!==window.self||!location.pathname.includes(marker)||window.__gsDevViewMode)return;
window.__gsDevViewMode=true;
const touch=(navigator.maxTouchPoints||0)>0,coarse=matchMedia("(any-pointer: coarse)").matches;
const smallScreen=Math.min(screen.width||Infinity,screen.height||Infinity)<=1100;
const mobile=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||((touch||coarse)&&smallScreen);
if(!mobile)return;
const path=location.pathname.split(marker)[1]||"";
const workspace=/^subjects\/(?:learning\/(?:workspace|topic-workspace)(?:\/index\.html|\/)?|artificial-intelligence\/machine-learning\/sections\.html)$/.test(path);
const directLesson=/^content\/.*\.html$/.test(path)||/\/chapters\/[^/]+\/(?:index\.html)?$/.test(path)||/^lessons\//.test(path);
let meta=document.querySelector('meta[name="viewport"]');
if(!meta){meta=document.createElement("meta");meta.name="viewport";document.head.append(meta)}
const desktopViewport="width=1280, user-scalable=yes";
let searchScale=null;
function setReading(reading){const mode=reading?"mobile":"desktop";if(document.documentElement.dataset.gsDevView===mode)return;searchScale=null;document.documentElement.dataset.gsDevView=mode;meta.setAttribute("content",reading?"width=device-width, initial-scale=1, user-scalable=yes":desktopViewport);}
// Mobile browsers may zoom a focused input even though the desktop page already fits.
// Temporarily pin the current visual scale BEFORE focus, without changing layout width.
function lockSearchScale(){
 if(document.documentElement.dataset.gsDevView!=="desktop")return false;
 if(searchScale!==null)return true;
 const v=window.visualViewport,scale=Number(v?.scale)||Math.min(1,(screen.width||400)/1280);
 searchScale=Math.max(.1,Math.min(5,scale));
 const value=String(searchScale);
 meta.setAttribute("content","width=1280, minimum-scale="+value+", maximum-scale="+value+", user-scalable=no");
 return true;
}
function unlockSearchScale(){
 if(searchScale===null)return;
 searchScale=null;
 if(document.documentElement.dataset.gsDevView==="desktop")meta.setAttribute("content",desktopViewport);
}
function sync(){const p=new URLSearchParams(location.search);setReading(directLesson||(workspace&&Boolean(p.get("chapter")||p.get("topic"))));}
window.gsViewportMode={isMobileDevice:true,setReading,sync,lockSearchScale,unlockSearchScale};sync();window.addEventListener("popstate",sync);window.addEventListener("pageshow",sync);
})();
