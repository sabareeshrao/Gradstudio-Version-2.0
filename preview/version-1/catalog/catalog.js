(()=>{'use strict';
const $=id=>document.getElementById(id),list=$('catalog-list'),search=$('catalog-search'),availability=$('availability'),buttons=[...document.querySelectorAll('[data-domain]')];
const q=new URLSearchParams(location.search);let domain=q.get('domain')||'all';if(!buttons.some(b=>b.dataset.domain===domain))domain='all';
function node(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el;}
let records=[];
function render(){
 const term=search.value.trim().toLowerCase(),state=availability.value;
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.domain===domain)));
 const filtered=records.filter(([slug,s])=>(domain==='all'||domain===s.domain)&&(state==='all'||state===s.availability)&&(!term||(s.title+' '+s.category+' '+slug).toLowerCase().includes(term)));
 $('catalog-status').textContent=filtered.length+' of '+records.length+' subjects';
 const groups=new Map();for(const [slug,s] of filtered){const label=(s.domain==='artificial-intelligence'?'Intelligence':'Engineering')+' / '+s.category;if(!groups.has(label))groups.set(label,[]);groups.get(label).push([slug,s]);}
 list.replaceChildren();if(!groups.size){list.append(node('p','empty','No matching subjects.'));return;}
 for(const [label,items] of groups){const section=node('section','catalog-group'),grid=node('div','catalog-grid');section.append(node('h2','',label),grid);
  for(const [slug,s] of items){const card=node('a','catalog-card'),info=node('span');card.href='subject.html?subject='+encodeURIComponent(slug);card.dataset.status=s.availability;const desc=s.availability==='published'?s.sections+' sections · '+s.chapters+' published chapters':s.availability==='syllabus'?s.sections+' sections · '+s.chapters+' planned chapters':'Syllabus pending';info.append(node('strong','',s.title),node('small','',desc));const arrow=node('span','arrow','↗');arrow.setAttribute('aria-hidden','true');card.append(info,arrow);grid.append(card);}list.append(section);}
}
buttons.forEach(b=>b.addEventListener('click',()=>{domain=b.dataset.domain;render();}));search.addEventListener('input',render);availability.addEventListener('change',render);
fetch('catalog.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Catalog could not be loaded.');return r.json()}).then(data=>{records=Object.entries(data.subjects);const states=records.reduce((a,[,s])=>(a[s.availability]++,a),{published:0,syllabus:0,pending:0});$('catalog-caption').textContent=records.length+' subjects · '+states.published+' published · '+states.syllabus+' syllabus available · '+states.pending+' syllabus pending';render()}).catch(e=>{$('catalog-status').textContent=e.message;});
})();
