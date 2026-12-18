/* Shared curriculum model. Published IDs and file mappings are authoritative;
 * legacy allocated CH IDs are not silently mixed into a replacement syllabus. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.gsSubjectOverviewModel=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const normalize=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim();
  function uniqueByTitle(sections,source){
    const map=new Map();
    for(const s of sections||[]){
      const key=normalize(s.title);
      if(!key||map.has(key))throw Error('Ambiguous section title in '+source+': '+s.title);
      map.set(key,s);
    }
    return map;
  }
  function build(syllabus,published,topicPlan){
    if(!syllabus||!Array.isArray(syllabus.sections))throw Error('Invalid subject syllabus.');
    const original=uniqueByTitle(syllabus.sections,'canonical syllabus');
    const live=uniqueByTitle(published?.sections,'published manifest');
    const plan=uniqueByTitle(topicPlan?.sections,'topic manifest');
    for(const s of [...live.values(),...plan.values()]){
      if(!original.has(normalize(s.title)))throw Error('Syllabus mapping needs review: '+s.title);
    }
    const ids=new Set();
    const sections=syllabus.sections.map(s=>{
      const key=normalize(s.title),liveSection=live.get(key),planSection=plan.get(key);
      const liveTopics=liveSection?.topics||[],planTopics=planSection?.topics||[];
      const publishedById=new Map(liveTopics.map(t=>[t.id,t]));
      const ordered=published||topicPlan
        ? [...(planSection?planTopics:liveTopics),...liveTopics.filter(t=>!planTopics.some(p=>p.id===t.id)&&planSection)]
        : (s.chapters||[]);
      const chapters=ordered.map(t=>{
        const current=publishedById.get(t.id);
        if(!t.id||ids.has(t.id))throw Error('Missing or duplicate chapter ID: '+t.id);
        ids.add(t.id);
        if(current&&!current.file)throw Error('Missing published file mapping: '+t.id);
        return {id:t.id,title:current?.title||t.title,available:!!current};
      });
      return {id:s.id,title:s.title,chapters};
    });
    const chapters=sections.flatMap(s=>s.chapters);
    const available=chapters.filter(c=>c.available).length;
    return {sections,chapters:chapters.length,available,state:available===0?(chapters.length?'syllabus-only':'placeholder'):available===chapters.length?'published':'partial'};
  }
  return {build,normalize};
});
