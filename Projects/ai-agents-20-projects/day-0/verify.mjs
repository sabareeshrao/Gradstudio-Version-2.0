import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {makeEngine} from './engine.js';
import {project} from './timeline.js';
import {mentorNotes} from './mentor.js';
const e=makeEngine(project);
assert.equal(e.events.length,95);
assert.equal(e.commitDetails.length,2);
assert.equal(project.plannedPhaseCount,10);
for(let i=0;i<e.events.length;i++){const x=e.events[i];assert.equal(x.index,i);assert.equal(x.commit,i<33?0:1);assert.equal(e.timeIndex(x.day,x.time),i);if(x.kind!=='add'||x.text.trim())assert.ok(mentorNotes[i+1]?.trim(),'Missing mentor '+(i+1));}
assert.equal(e.events[0].stamp,'D01 09:00');assert.equal(e.events[32].stamp,'D01 09:32');assert.equal(e.events[33].stamp,'D01 09:33');assert.equal(e.events.at(-1).stamp,'D01 10:34');
assert.deepEqual(project.chapterStarts[1].map(x=>x[0]),[1,9,14,32]);assert.deepEqual(project.chapterStarts[2].map(x=>x[0]),[34,41,48,58,78,92]);
assert.equal(e.snapshot(15).size,0);assert.equal(e.snapshot(16).get('workstation-checklist.md').length,0);
const source=(name,step=94)=>e.snapshot(step).get(name).map(x=>x.text).join('\n')+'\n';
assert.equal(e.snapshot(32).size,1);
assert.equal(source('workstation-checklist.md',32),readFileSync(new URL('./project/workstation-checklist.md',import.meta.url),'utf8'));
const names=['workstation-checklist.md',"python-readiness/pyproject.toml","python-readiness/.python-version","python-readiness/uv.lock","python-readiness/main.py","python-readiness/tests/test_main.py","python-readiness/.gitignore"];
for(const file of names)assert.equal(source(file),readFileSync(new URL('./project/'+file,import.meta.url),'utf8'),file);
assert.equal(e.snapshot(46).has('python-readiness/uv.lock'),false);
assert.equal(e.snapshot(47).get('python-readiness/uv.lock').length,79);
assert.equal(e.snapshot(47).get('python-readiness/pyproject.toml').length,10);
for(let i=94;i>=0;i--){const a=JSON.stringify([...e.snapshot(i)]);assert.equal(a,JSON.stringify([...makeEngine(project).snapshot(i)]),'Reverse seek '+i);}
for(let i=0;i<95;i++){assert.equal(JSON.stringify([...e.snapshot(i)]),JSON.stringify([...makeEngine(project).snapshot(i)]),'Forward seek '+i);}
console.log('PASS: 95 action IDs/timestamps, 10 chapter starts, mentor coverage, atomic generated files, 95 forward and reverse snapshots, seven exact source files');
