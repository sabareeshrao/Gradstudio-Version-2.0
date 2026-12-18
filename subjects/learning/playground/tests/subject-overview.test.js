'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {build}=require('../site/templates/subject-overview/subject-data.js');
const syllabus={sections:[{id:'SEC-1',title:'Foundations & Practice',chapters:[{id:'CH-1',title:'Legacy allocation'}]},{id:'SEC-2',title:'Projects',chapters:[]}]};
const live={sections:[{title:'Foundations and Practice',topics:[{id:'ML-1',title:'Actual chapter',file:'content/ML-1.html'}]}]};
test('published IDs supersede legacy chapter allocations without changing section IDs',()=>{
 const result=build(syllabus,live);
 assert.equal(result.state,'published');assert.equal(result.available,1);
 assert.deepEqual(result.sections[0],{id:'SEC-1',title:'Foundations & Practice',chapters:[{id:'ML-1',title:'Actual chapter',available:true}]});
 assert.equal(result.sections[1].chapters.length,0);
});
test('partially published curriculum preserves plan order and marks missing files unavailable',()=>{
 const plan={sections:[{title:'Foundations and Practice',topics:[{id:'ML-2',title:'Future chapter'},{id:'ML-1',title:'Old title'}]}]};
 const result=build(syllabus,live,plan);
 assert.equal(result.state,'partial');assert.equal(result.chapters,2);assert.equal(result.available,1);
 assert.deepEqual(result.sections[0].chapters.map(c=>[c.id,c.title,c.available]),[['ML-2','Future chapter',false],['ML-1','Actual chapter',true]]);
});
test('published files stay available even when omitted from a topic plan',()=>{
 const result=build(syllabus,live,{sections:[{title:'Foundations and Practice',topics:[]}]});
 assert.equal(result.available,1);assert.equal(result.chapters,1);
});
test('syllabus-only allocated chapters are not offered as lessons',()=>{
 const result=build(syllabus);
 assert.equal(result.state,'syllabus-only');assert.equal(result.available,0);
 assert.equal(result.sections[0].chapters[0].available,false);
});
test('empty placeholder retains planned section titles and has zero available chapters',()=>{
 const result=build({sections:syllabus.sections.map(s=>({...s,chapters:[]}))});
 assert.equal(result.state,'placeholder');assert.equal(result.available,0);assert.equal(result.chapters,0);assert.equal(result.sections.length,2);
});
test('unmapped published sections are rejected rather than silently dropped',()=>{
 assert.throws(()=>build(syllabus,{sections:[{title:'Unknown',topics:[]}]}),/Syllabus mapping needs review/);
});
test('missing published file and duplicate chapter IDs are rejected',()=>{
 assert.throws(()=>build(syllabus,{sections:[{title:'Foundations and Practice',topics:[{id:'ML-1',title:'Missing file'}]}]}),/Missing published file/);
 assert.throws(()=>build(syllabus,{sections:[{title:'Foundations and Practice',topics:[...live.sections[0].topics,...live.sections[0].topics]}]}),/duplicate chapter ID/);
});
