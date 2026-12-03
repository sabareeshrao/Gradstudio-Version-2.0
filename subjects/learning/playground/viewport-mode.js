/* GradStudio Developer Playground: mobile desktop-layout preference. */
(()=>{"use strict";
if(window.top!==window.self||!location.pathname.includes("/subjects/learning/playground/site/")||window.__gsDevViewMode)return;
window.__gsDevViewMode=true;
const key="gradstudio-playground-view-mode-v1",desktopWidth=1280;
const touch=(navigator.maxTouchPoints||0)>0,coarse=matchMedia("(any-pointer: coarse)").matches;
const smallScreen=Math.min(screen.width||Infinity,screen.height||Infinity)<=1100;
const mobile=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||((touch||coarse)&&smallScreen);
if(!mobile)return;
function get(){for(const name of ["localStorage","sessionStorage"]){try{const value=window[name].getItem(key);if(value==="mobile"||value==="desktop")return value}catch{}}return "desktop"}
function save(value){let persisted=false;for(const name of ["localStorage","sessionStorage"]){try{window[name].setItem(key,value);persisted=true}catch{}}return persisted}
let mode=get(),meta=document.querySelector('meta[name="viewport"]');
if(!meta){meta=document.createElement("meta");meta.name="viewport";document.head.append(meta)}
function apply(){meta.setAttribute("content",mode==="desktop"?"width="+desktopWidth+", user-scalable=yes":"width=device-width, initial-scale=1, user-scalable=yes");document.documentElement.dataset.gsDevView=mode}
apply();
function mount(){if(document.getElementById("gs-dev-view-switch"))return;
const style=document.createElement("style");style.id="gs-dev-view-switch-css";style.textContent='#gs-dev-view-switch{position:fixed;right:calc(10px * var(--gs-view-magnify,1));bottom:calc(10px * var(--gs-view-magnify,1) + env(safe-area-inset-bottom,0px));z-index:2147483000;display:flex;align-items:center;gap:2px;box-sizing:border-box;padding:3px;border:1px solid #d9d9df;border-radius:12px;background:#fffffff5;color:#1d1d1f;box-shadow:0 3px 14px #0002;transform:scale(var(--gs-view-magnify,1));transform-origin:bottom right;font:12px/1.2 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;isolation:isolate}#gs-dev-view-switch button{appearance:none;border:0;background:transparent;color:#55555b;font:inherit;font-weight:600;padding:8px 10px;border-radius:8px;cursor:pointer;white-space:nowrap}#gs-dev-view-switch button[aria-pressed=true]{background:#212121;color:white}#gs-dev-view-switch button:focus-visible{outline:2px solid #e66b24;outline-offset:1px}#gs-dev-view-switch[hidden]{display:none!important}';
document.head.append(style);
const group=document.createElement("div");group.id="gs-dev-view-switch";group.setAttribute("role","group");group.setAttribute("aria-label","Page layout");const buttons=[];
function sync(){for(const b of buttons)b.setAttribute("aria-pressed",String(b.dataset.mode===mode));const scale=window.visualViewport?.scale||1;group.style.setProperty("--gs-view-magnify",String(Math.max(1,Math.min(3.5,1/scale))));group.hidden=!!document.fullscreenElement}
for(const name of ["desktop","mobile"]){const button=document.createElement("button");button.type="button";button.dataset.mode=name;button.textContent=name==="desktop"?"Desktop":"Mobile";button.addEventListener("click",()=>{if(mode===name)return;mode=name;const saved=save(mode);apply();sync();if(saved)location.reload()});buttons.push(button);group.append(button)}
document.body.append(group);sync();window.visualViewport?.addEventListener("resize",sync,{passive:true});window.addEventListener("resize",sync,{passive:true});document.addEventListener("fullscreenchange",sync);window.addEventListener("pageshow",()=>{const saved=get();if(saved!==mode){mode=saved;apply()}sync()});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();