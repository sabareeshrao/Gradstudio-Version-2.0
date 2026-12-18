'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const base=path.resolve(__dirname,'../site/templates/subject-overview'),model=require(path.join(base,'subject-data.js')),routes=require('../subject-overview-routes.js'),theme=require(path.join(base,'subject-theme.js')),catalog=require(path.join(base,'catalog.json'));
const manifest=require('../site/templates/homepage-coverflow/published-learning-lessons.json');
const subjects=Object.entries(catalog.subjects);
assert.equal(subjects.length,151);
assert.deepEqual(new Set(routes.subjects),new Set(subjects.map(([s])=>s)));
let counts={published:0,syllabus:0,pending:0,liveChapters:0,plannedChapters:0};
const origin='https://example.test/Gradstudio-Version-2.0/subjects/learning/playground/site/';
for(const [slug,s] of subjects){
 counts[s.availability]++;
 const params=new URLSearchParams({subject:slug,domain:s.domain});
 assert.equal(routes.fromPath('subjects/learning/workspace/index.html',params),slug);
 assert.equal(routes.fromPath('subjects/'+s.domain+'/'+slug+'/index.html',new URLSearchParams()),slug);
 assert.equal(routes.fromPath('subjects/'+s.domain+'/'+slug+'/sections.html',new URLSearchParams()),slug);
 assert.equal(routes.fromHash('#missing-subjects/'+slug),slug);
 if(s.availability==='published'){
  const canonical=s.canonical?require(path.resolve(__dirname,'../../../',s.canonical)):null,live=manifest.subjects[slug];
  const result=model.buildPublished(slug,s,canonical,live);
  assert.equal(result.chapters,s.chapters);assert.equal(result.sections.length,s.sections);
  for(const sec of result.sections)for(const ch of sec.chapters){const url=new URL(model.lessonURL(origin,slug,s,sec,ch));assert.equal(url.searchParams.get('subject'),slug);assert.equal(url.searchParams.get(s.route==='topic'?'topic':'chapter'),ch.id);assert.equal(routes.fromPath('subjects/learning/'+(s.route==='topic'?'topic-workspace':'workspace')+'/index.html',url.searchParams),null);}
  counts.liveChapters+=result.chapters;
 }else if(s.availability==='syllabus'){
  const result=model.buildPlanned(require(path.join(base,'curricula',slug+'.json')));
  assert.equal(result.chapters,s.chapters);assert.equal(result.sections.length,s.sections);
  assert.equal(result.available,0);assert.ok(s.source.includes(catalog.sourceCommit));
  for(const sec of result.sections)for(const ch of sec.chapters)assert.equal(model.lessonURL(origin,slug,s,sec,ch),null);
  const old=new URLSearchParams({subject:slug,section:'SEC-10',chapter:'DEMO-SEC-10'});
  assert.equal(routes.fromPath('subjects/learning/workspace/index.html',old),slug);
  counts.plannedChapters+=result.chapters;
 }else{assert.equal(model.pending().sections.length,0);assert.equal(model.pending().available,0);}
}
assert.equal(routes.fromPath('subjects/learning/workspace/index.html',new URLSearchParams({subject:'unknown'})),null);
assert.equal(routes.fromHash('#missing-subjects/unknown'),null);
assert.deepEqual(counts,{published:16,syllabus:74,pending:61,liveChapters:1811,plannedChapters:7744});
for(const color of [[255,221,0],[30,144,255],[255,90,30],[180,205,210],[0,0,0]])assert.ok(1.05/(theme.luminance(theme.darken(color))+.05)>=4.65);
console.log(JSON.stringify(counts,null,2));
console.log('PASS: 151 subject routes, all 1811 published chapter links, 7744 unlinked AST chapters, pending and accessible palette states');
