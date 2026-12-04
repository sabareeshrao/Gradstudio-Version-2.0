/* GradStudio Developer Playground: fixed desktop layout on mobile. */
(()=>{"use strict";
if(window.top!==window.self||!location.pathname.includes("/subjects/learning/playground/site/")||window.__gsDevViewMode)return;
window.__gsDevViewMode=true;
const desktopWidth=1280;
const touch=(navigator.maxTouchPoints||0)>0,coarse=matchMedia("(any-pointer: coarse)").matches;
const smallScreen=Math.min(screen.width||Infinity,screen.height||Infinity)<=1100;
const mobile=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||((touch||coarse)&&smallScreen);
if(!mobile)return;
let meta=document.querySelector('meta[name="viewport"]');
if(!meta){meta=document.createElement("meta");meta.name="viewport";document.head.append(meta)}
meta.setAttribute("content","width="+desktopWidth+", user-scalable=yes");
document.documentElement.dataset.gsDevView="desktop";
})();