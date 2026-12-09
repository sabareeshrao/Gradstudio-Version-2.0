/* Shared section presentation. Topic titles are a pinned, verified syllabus snapshot. */
(()=>{
"use strict";
const key="gradstudio-playground-section-view";
let selected="grid";
try{if(localStorage.getItem(key)==="vertical")selected="vertical";}catch{}
const mounted=new Map();
const script=document.getElementById("gs-section-view-js");
const dataURL=new URL("section-topic-titles.json?v=2",script?.src||location.href);
let syllabus=null,loadPromise=null;
const normalize=s=>String(s||"").normalize("NFKC").toLowerCase().replace(/&/g," and ").replace(/[’']/g,"").replace(/[^a-z0-9]+/g," ").trim();
const pad=n=>String(n).padStart(2,"0");
function subjectSlug(grid){
 if(grid.matches(".frontend-roadmap-grid"))return "frontend-development";
 const match=location.pathname.match(/\/subjects\/(?:artificial-intelligence|non-artificial-intelligence)\/([^/]+)\//);
 return match?.[1]||new URLSearchParams(location.search).get("subject")||"machine-learning";
}
function element(tag,cls,value){const n=document.createElement(tag);n.className=cls;if(value!==undefined)n.textContent=value;return n;}
function getCards(grid){
 return [...grid.children].map(item=>item.matches("a.section-card,a.gs-subject-art-card,.frontend-roadmap-grid>a")?item:item.querySelector(":scope > a.gs-subject-art-card")).filter(Boolean);
}
function restoreCard(card){
 const left=card.querySelector(":scope > .gs-section-left"),panel=card.querySelector(":scope > .gs-section-topic-panel");
 if(left){while(left.firstChild)card.insertBefore(left.firstChild,left);left.remove();}
 if(panel)panel.remove();
}
function paintCard(card,subject){
 const title=card.querySelector(".gs-section-title")?.textContent.trim(),number=card.querySelector(".gs-section-number")?.textContent.trim();
 if(!title||!number)return;
 let left=card.querySelector(":scope > .gs-section-left"),panel=card.querySelector(":scope > .gs-section-topic-panel");
 if(!left){
  left=element("div","gs-section-left");
  while(card.firstChild)left.append(card.firstChild);
  panel=element("div","gs-section-topic-panel");card.append(left,panel);
 }
 panel.replaceChildren();
 const heading=element("div","gs-topic-heading");
 heading.append(element("span","gs-topic-section-number",number),element("span","gs-topic-section-title",title));panel.append(heading);
 const entry=syllabus?.subjects?.[subject]?.sections?.find(s=>normalize(s.title)===normalize(title));
 if(!entry||!entry.topics.length){
  panel.append(element("div","gs-topic-status",syllabus===null?"Loading syllabus topics…":syllabus===false?"Syllabus topics could not be loaded.":"Syllabus topics not yet available for this section."));
  return;
 }
 panel.append(element("div","gs-topic-count",entry.topics.length+" syllabus "+(entry.topics.length===1?"topic":"topics")));
 const list=element("ol","gs-topic-list"+(entry.topics.length>6?" gs-topic-list-dense":""));
 entry.topics.forEach((topic,i)=>{const li=element("li","gs-topic-row");li.append(element("span","gs-topic-index",number+"."+pad(i+1)),element("span","gs-topic-name",topic));list.append(li);});
 panel.append(list);
}
function refresh(grid){
 if(selected!=="vertical")return;
 for(const card of getCards(grid))paintCard(card,subjectSlug(grid));
}
function load(){
 if(!loadPromise)loadPromise=fetch(dataURL,{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("Syllabus unavailable");return r.json()}).then(data=>{syllabus=data;}).catch(()=>{syllabus=false;}).then(()=>{for(const grid of mounted.keys())refresh(grid);});
 return loadPromise;
}
function apply(view,save){
 selected=view==="vertical"?"vertical":"grid";
 for(const [grid,buttons] of mounted){
  grid.classList.toggle("gs-section-vertical",selected==="vertical");
  for(const button of buttons)button.setAttribute("aria-pressed",String(button.dataset.view===selected));
  if(selected==="vertical")refresh(grid);else for(const card of getCards(grid))restoreCard(card);
 }
 if(selected==="vertical")load();
 if(save)try{localStorage.setItem(key,selected);}catch{}
}
function makeButton(view,label){
 const b=element("button","gs-section-view-button");b.type="button";b.dataset.view=view;
 const icon=element("span","gs-section-view-icon gs-section-view-icon-"+view);icon.setAttribute("aria-hidden","true");
 for(let i=0;i<(view==="grid"?4:3);i++)icon.append(document.createElement("i"));
 b.append(icon,document.createTextNode(label));b.addEventListener("click",()=>apply(view,true));return b;
}
function mount(grid,toolbar,search){
 if(!grid||mounted.has(grid))return;
 const group=element("div","gs-section-view-toggle");group.setAttribute("role","group");group.setAttribute("aria-label","Section view");
 const buttons=[makeButton("grid","Grid"),makeButton("vertical","Vertical")];group.append(...buttons);
 const controls=element("div","gs-section-view-controls"+(toolbar?"":" gs-section-view-standalone"));
 if(toolbar){if(search)controls.append(search);controls.append(group);toolbar.append(controls);}
 else{controls.append(group);grid.before(controls);}
 mounted.set(grid,buttons);
 new MutationObserver(()=>{routeGrid(grid);refresh(grid);}).observe(grid,{childList:true});
 routeGrid(grid);
 apply(selected,false);
}
function routeCard(card,grid){
 if(card.dataset.gsTopicRoute)return;
 const title=card.querySelector(".gs-section-title")?.textContent.trim(),number=card.querySelector(".gs-section-number")?.textContent.trim();
 if(!title||!number)return;
 const slug=subjectSlug(grid),img=card.querySelector("img"),domain=(img?.src||location.pathname).match(/\/(artificial-intelligence|non-artificial-intelligence)\//)?.[1]||(grid.matches(".frontend-roadmap-grid")?"non-artificial-intelligence":"");
 if(!domain)return;
 const root=new URL("../../subjects/learning/topic-workspace/index.html",script.src);
 const back=new URL(location.href);back.searchParams.delete("section");back.searchParams.delete("chapter");back.searchParams.delete("topic");
 const old=new URL(card.href,location.href);const sectionId=old.searchParams.get("section")||(img?.src||"").match(/\/(SEC-\d+)\.svg/i)?.[1]||"";
 root.search=new URLSearchParams({subject:slug,domain,section:number,title,back:back.href,legacy:old.href,...(sectionId?{sectionId}:{})});
 card.dataset.gsTopicRoute="1";card.href=root.href;
 card.addEventListener("click",e=>{if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();e.stopImmediatePropagation();location.assign(root.href);},true);
}
function routeGrid(grid){for(const card of getCards(grid))routeCard(card,grid);}
function scan(){
 const overview=document.getElementById("overview");
 if(overview){const toolbar=overview.querySelector(".toolbar");mount(overview.querySelector(".grid"),toolbar,toolbar?.querySelector(".search"));}
 const grid=document.querySelector(".gs-subject-art-grid"),toolbar=document.querySelector(".gs-subject-toolbar");
 if(grid&&toolbar)mount(grid,toolbar,toolbar.querySelector(".gs-subject-search"));
 const roadmap=document.querySelector("#missing-detail-frontend .frontend-roadmap-grid");
 if(roadmap)mount(roadmap,null,null);
}
document.addEventListener("gs-section-artwork-ready",scan);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",scan,{once:true});else scan();
window.addEventListener("storage",event=>{if(event.key===key)apply(event.newValue,false);});
})();
