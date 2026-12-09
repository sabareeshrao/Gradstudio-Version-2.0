/* Shared, persistent view switch. Never rebuild or reorder section cards. */
(()=>{
"use strict";
const key="gradstudio-playground-section-view";
let selected="grid";
try{if(localStorage.getItem(key)==="vertical")selected="vertical";}catch{}
const mounted=new Map();
function apply(view,save){
 selected=view==="vertical"?"vertical":"grid";
 for(const [grid,buttons] of mounted){
  grid.classList.toggle("gs-section-vertical",selected==="vertical");
  for(const button of buttons)button.setAttribute("aria-pressed",String(button.dataset.view===selected));
 }
 if(save)try{localStorage.setItem(key,selected);}catch{}
}
function makeButton(view,label){
 const b=document.createElement("button");b.type="button";b.className="gs-section-view-button";b.dataset.view=view;
 const icon=document.createElement("span");icon.className="gs-section-view-icon gs-section-view-icon-"+view;icon.setAttribute("aria-hidden","true");
 const count=view==="grid"?4:3;
 for(let i=0;i<count;i++)icon.append(document.createElement("i"));
 b.append(icon,document.createTextNode(label));b.addEventListener("click",()=>apply(view,true));return b;
}
function mount(grid,toolbar,search){
 if(!grid||mounted.has(grid))return;
 const group=document.createElement("div");group.className="gs-section-view-toggle";group.setAttribute("role","group");group.setAttribute("aria-label","Section view");
 const buttons=[makeButton("grid","Grid"),makeButton("vertical","Vertical")];group.append(...buttons);
 if(toolbar){
  const controls=document.createElement("div");controls.className="gs-section-view-controls";
  if(search)controls.append(search);
  controls.append(group);toolbar.append(controls);
 }else{
  const controls=document.createElement("div");controls.className="gs-section-view-controls gs-section-view-standalone";controls.append(group);grid.before(controls);
 }
 mounted.set(grid,buttons);apply(selected,false);
}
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
