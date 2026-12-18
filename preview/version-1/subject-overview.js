(()=>{
'use strict';
const $=id=>document.getElementById(id);
const search=$('search'),container=$('sections'),expand=$('expand'),status=$('status');
const assetRoot=new URL('./data/',location.href),subjectRoot=new URL('./data/subjects/',location.href);
const liveRoot=new URL('https://sabareeshrao.github.io/Gradstudio-Version-2.0/subjects/learning/playground/site/subjects/');
const query=new URLSearchParams(location.search),slug=query.get('subject')||'machine-learning';
if(slug&&/^[a-z0-9-]+$/.test(slug)){
  document.documentElement.dataset.subject=slug;
  document.querySelector('meta[name=theme-color]').content=getComputedStyle(document.documentElement).getPropertyValue('--paper').trim();
}
const descriptions={
  'machine-learning':'Machine learning develops models that learn patterns from data to make predictions or decisions. It brings together statistics, algorithms and evaluation to solve problems without explicitly programming every rule.',
  'python':'Python is a general-purpose programming language known for readable syntax and a rich library ecosystem. It is widely used in automation, backend development, data science and AI.',
  'kubernetes':'Kubernetes orchestrates containerized applications across clusters of machines. It manages deployment, scaling, networking and recovery from failures.'
};
let records=[],manualOpen=new Set(),searching=false,model=null,subject=null,domain=null;
function create(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
async function getJSON(url){const response=await fetch(url,{cache:'no-cache'});if(!response.ok)throw Error('Curriculum data could not be loaded. Please try again.');return response.json();}
function lessonLink(section,chapter){
  const u=new URL('learning/workspace/index.html',liveRoot);
  u.search=new URLSearchParams({subject:slug,domain,section:section.id,chapter:chapter.id});
  return u.href;
}
function syncExpand(){
  const visible=records.filter(r=>!r.details.hidden);
  expand.textContent=visible.length&&visible.every(r=>r.details.open)?'Collapse all':'Expand all';
  expand.disabled=!visible.length;
}
function mount(data){
  records=data.sections.map((section,index)=>{
    const details=create('details','section'),summary=create('summary'),count=section.chapters.length;
    const available=section.chapters.filter(c=>c.available).length;
    const caption=count===0?'Chapters pending':available===count?count+' chapters':available?available+' of '+count+' available':count+' planned chapters';
    summary.append(create('span','section-number',String(index+1).padStart(2,'0')),create('span','section-title',section.title),create('span','section-count',caption));
    const chevron=create('span','chevron');chevron.setAttribute('aria-hidden','true');summary.append(chevron);details.append(summary);
    const chapters=create('ol','chapter-list');
    const rows=section.chapters.map(chapter=>{
      const li=create('li','chapter'),item=create(chapter.available?'a':'div',chapter.available?'':'planned');
      if(chapter.available){item.href=lessonLink(section,chapter);item.target='_blank';item.rel='noopener';item.setAttribute('aria-label','Open '+chapter.title);}
      item.append(create('span','chapter-id',chapter.id),create('span','chapter-title',chapter.title),create('span','chapter-meta',chapter.available?'Open lesson':'Planned'));
      li.append(item);chapters.append(li);return {chapter,li};
    });
    if(rows.length)details.append(chapters);
    else details.append(create('div','section-note','Chapters for this section have not been uploaded or allocated yet.'));
    container.append(details);
    details.addEventListener('toggle',()=>{if(!searching){if(details.open)manualOpen.add(section.id);else manualOpen.delete(section.id);}syncExpand();});
    return {section,details,rows};
  });
  filter();
}
function filter(){
  const term=search.value.trim().toLocaleLowerCase(),hadSearch=searching;searching=!!term;
  let visible=0,chapterMatches=0;
  for(const r of records){
    const whole=(r.section.title+' '+r.section.id).toLocaleLowerCase().includes(term);
    let n=0;
    for(const {chapter,li} of r.rows){const hit=!term||whole||(chapter.title+' '+chapter.id).toLocaleLowerCase().includes(term);li.hidden=!hit;if(hit)n++;}
    r.details.hidden=!!term&&!whole&&n===0;
    if(!r.details.hidden){visible++;chapterMatches+=n;}
    if(term)r.details.open=!r.details.hidden;
    else if(hadSearch)r.details.open=manualOpen.has(r.section.id);
  }
  container.hidden=visible===0;$('empty').hidden=visible!==0;
  $('empty-title').textContent=term?'No matching sections or chapters':'Syllabus is not yet available';
  $('empty-description').textContent=term?'Try another search term.':'This subject is listed, but its curriculum has not been allocated.';
  status.textContent=term?visible+' matching '+(visible===1?'section':'sections')+' · '+chapterMatches+' '+(chapterMatches===1?'chapter':'chapters'):'';
  syncExpand();
}
function setAll(open){
  for(const r of records.filter(r=>!r.details.hidden)){
    r.details.open=open;if(!searching){if(open)manualOpen.add(r.section.id);else manualOpen.delete(r.section.id);}
  }
  syncExpand();
}
search.addEventListener('input',filter);
expand.addEventListener('click',()=>setAll(expand.textContent!=='Collapse all'));
$('syllabus').addEventListener('click',()=>{search.value='';filter();setAll(true);$('curriculum').scrollIntoView({block:'start'});});
$('retry').addEventListener('click',()=>location.reload());
async function boot(){
  if(!slug||!/^[a-z0-9-]+$/.test(slug))throw Error('Choose a subject from the GradStudio catalog.');
  const [registry,published,topics]=await Promise.all([
    getJSON(new URL('registry.json',subjectRoot)),
    getJSON(new URL('published-learning-lessons.json',assetRoot)),
    getJSON(new URL('topic-workspace-manifest.json',assetRoot))
  ]);
  subject=registry.subjects.find(s=>s.slug===slug);
  if(!subject||!subject.syllabus)throw Error('No registered syllabus for this subject.');
  domain=subject.domainId==='DOM-AI'?'artificial-intelligence':'non-artificial-intelligence';
  const syllabusURL=new URL(subject.syllabus,subjectRoot),syllabus=await getJSON(syllabusURL);
  model=window.gsSubjectOverviewModel.build(syllabus,published.subjects?.[slug],topics.subjects?.[slug]);
  const title=syllabus.title||subject.title;
  document.title=title+' · GradStudio';$('subject-title').textContent=$('crumb-subject').textContent=title;
  $('category').textContent=domain==='artificial-intelligence'?'Artificial Intelligence':(subject.category||'Engineering');
  $('description').textContent=descriptions[slug]||'';$('description').hidden=!descriptions[slug];
  const explore=domain==='artificial-intelligence'?'Explore Intelligence':'Explore Engineering',exploreURL=new URL(domain==='artificial-intelligence'?'explore-intelligence/':'explore-engineering/',subjectRoot);
  $('explore-crumb').href=new URL(domain==='artificial-intelligence'?'explore-intelligence/':'explore-engineering/',liveRoot).href;$('explore-crumb').textContent=explore;
  document.querySelectorAll('[data-pilot-subject]').forEach(a=>{if(a.dataset.pilotSubject===slug)a.setAttribute('aria-current','page');});
  const cover=$('cover');cover.alt=title+' subject cover';cover.addEventListener('load',()=>{cover.hidden=false;$('cover-fallback').hidden=true;});cover.addEventListener('error',()=>{cover.hidden=true;$('cover-fallback').hidden=false;});cover.src=new URL('thumbnails/domain-cover.svg',syllabusURL).href;
  $('section-count').textContent=model.sections.length.toLocaleString();
  $('chapter-count').textContent=model.chapters.toLocaleString();
  $('chapter-label').textContent=model.state==='published'?'Chapters':model.state==='placeholder'?'Chapters uploaded':'Planned chapters';
  $('curriculum-caption').textContent=model.state==='published'?'From foundations to end-to-end projects.':model.state==='partial'?model.available+' of '+model.chapters+' chapters available.':model.state==='syllabus-only'?'Planned curriculum. Lessons are not published yet.':'Planned sections · Chapters not yet available.';
  $('availability').hidden=model.state==='published';
  $('availability').textContent=model.state==='partial'?'This course contains both published lessons and planned chapters.':model.state==='syllabus-only'?'The syllabus is available; lesson content has not been published.':'This subject has planned sections, but no lesson content has been uploaded yet.';
  const first=model.sections.find(s=>s.chapters.some(c=>c.available));
  if(first){$('start').href=lessonLink(first,first.chapters.find(c=>c.available));$('start').target='_blank';$('start').rel='noopener';}
  else{$('start-label').textContent='Browse syllabus';$('start').querySelector('.play').hidden=true;$('start').addEventListener('click',e=>{e.preventDefault();search.value='';filter();$('curriculum').scrollIntoView({block:'start'});});$('syllabus').hidden=true;}
  mount(model);$('loading').hidden=true;$('subject-page').hidden=false;
  window.gsPersonalLibrary?.recordSubject({id:'subject:'+domain+'/'+slug,title,href:location.href.split('#')[0],image:cover.src});
}
boot().catch(error=>{$('loading').hidden=true;$('load-error').hidden=false;$('error-message').textContent=error.message||'Reload to try again.';});
})();
