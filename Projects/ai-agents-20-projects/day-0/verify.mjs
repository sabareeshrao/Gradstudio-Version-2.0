import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {makeEngine} from './engine.js';
import {project} from './timeline.js';
import {mentorNotes} from './mentor.js';
const e=makeEngine(project);
assert.equal(e.events.length,33);
assert.equal(e.commitDetails.length,1);
assert.equal(project.plannedPhaseCount,10);
for(let i=0;i<e.events.length;i++){const x=e.events[i];assert.equal(x.index,i);assert.equal(x.commit,0);assert.equal(e.timeIndex(x.day,x.time),i);assert.ok(mentorNotes[i+1]?.trim());}
assert.equal(e.events[0].stamp,'D01 09:00');assert.equal(e.events.at(-1).stamp,'D01 09:32');
assert.deepEqual(project.chapterStarts[1].map(x=>x[0]),[1,9,14,32]);
assert.equal(e.snapshot(15).size,0);assert.equal(e.snapshot(16).get('workstation-checklist.md').length,0);
const source=()=>e.snapshot(32).get('workstation-checklist.md').map(x=>x.text).join('\n')+'\n';
assert.equal(source(),readFileSync(new URL('./project/workstation-checklist.md',import.meta.url),'utf8'));
assert.equal(e.snapshot(0).size,0);assert.equal(source(),readFileSync(new URL('./project/workstation-checklist.md',import.meta.url),'utf8'));
for(let i=32;i>=0;i--){const a=JSON.stringify([...e.snapshot(i)]);assert.equal(a,JSON.stringify([...makeEngine(project).snapshot(i)]));}
console.log('PASS: 33 action IDs and timestamps, mentor coverage, four chapter starts, forward/reverse snapshots, byte-for-byte checklist reconstruction');
