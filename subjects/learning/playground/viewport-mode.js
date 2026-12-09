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
function setReading(reading){const mode=reading?"mobile":"desktop";if(document.documentElement.dataset.gsDevView===mode)return;document.documentElement.dataset.gsDevView=mode;meta.setAttribute("content",reading?"width=device-width, initial-scale=1, user-scalable=yes":"width=1280, user-scalable=yes");}
function sync(){const p=new URLSearchParams(location.search);setReading(directLesson||(workspace&&Boolean(p.get("chapter")||p.get("topic"))));}
window.gsViewportMode={isMobileDevice:true,setReading,sync};sync();window.addEventListener("popstate",sync);window.addEventListener("pageshow",sync);
})();
