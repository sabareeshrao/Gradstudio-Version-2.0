import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {makeEngine} from './engine.js';
import {project} from './timeline.js';
import {mentorNotes} from './mentor.js';
const e=makeEngine(project);
assert.equal(e.events.length,247);
assert.equal(e.commitDetails.length,4);
assert.equal(project.plannedPhaseCount,10);
for(let i=0;i<e.events.length;i++){const x=e.events[i];assert.equal(x.index,i);assert.equal(x.commit,i<33?0:i<95?1:i<157?2:3);assert.equal(e.timeIndex(x.day,x.time),i);if(x.kind!=='add'||x.text.trim())assert.ok(mentorNotes[i+1]?.trim(),'Missing mentor '+(i+1));}
assert.equal(e.events[0].stamp,'D01 09:00');assert.equal(e.events[32].stamp,'D01 09:32');assert.equal(e.events[33].stamp,'D01 09:33');assert.equal(e.events[94].stamp,'D01 10:34');assert.equal(e.events[95].stamp,'D01 10:35');assert.equal(e.events[156].stamp,'D01 11:36');assert.equal(e.events[157].stamp,'D01 11:37');assert.equal(e.events.at(-1).stamp,'D01 13:06');
assert.deepEqual(project.chapterStarts[1].map(x=>x[0]),[1,9,14,32]);assert.deepEqual(project.chapterStarts[2].map(x=>x[0]),[34,41,48,58,78,92]);
assert.equal(e.snapshot(15).size,0);assert.equal(e.snapshot(16).get('workstation-checklist.md').length,0);
assert.deepEqual(project.chapterStarts[3].map(x=>x[0]),[96,101,113,119,139,150]);
assert.deepEqual(project.chapterStarts[4].map(x=>x[0]),[158,164,178,193,212,242]);
const source=(name,step=246)=>e.snapshot(step).get(name).map(x=>x.text).join('\n')+'\n';
assert.equal(e.snapshot(32).size,1);
assert.equal(source('workstation-checklist.md',32),readFileSync(new URL('./project/workstation-checklist.md',import.meta.url),'utf8'));
const names=['workstation-checklist.md',"python-readiness/pyproject.toml","python-readiness/.python-version","python-readiness/uv.lock","python-readiness/main.py","python-readiness/tests/test_main.py","python-readiness/.gitignore","python-readiness/README.md","python-readiness/.vscode/extensions.json","python-readiness/.vscode/settings.json","python-readiness/.vscode/launch.json","python-readiness/readiness.ipynb"];
for(const file of names)assert.equal(source(file),readFileSync(new URL('./project/'+file,import.meta.url),'utf8'),file);
assert.equal(e.snapshot(46).has('python-readiness/uv.lock'),false);
assert.equal(e.snapshot(47).get('python-readiness/uv.lock').length,79);
assert.equal(e.snapshot(47).get('python-readiness/pyproject.toml').length,10);
assert.equal(source('python-readiness/.gitignore',94),'.venv/\n__pycache__/\n.pytest_cache/\n.env\n');
assert.equal(e.snapshot(118).has('python-readiness/README.md'),false);
assert.equal(e.snapshot(119).get('python-readiness/README.md').length,0);
assert.equal(e.snapshot(130).get('python-readiness/README.md').length,11);
assert.equal(e.snapshot(156).size,8);
assert.equal(e.snapshot(168).has('python-readiness/.vscode/extensions.json'),false);
assert.equal(e.snapshot(169).get('python-readiness/.vscode/extensions.json').length,0);
assert.equal(e.snapshot(214).get('python-readiness/readiness.ipynb').length,0);
const notebook=JSON.parse(source('python-readiness/readiness.ipynb'));assert.equal(notebook.cells.length,3);assert.ok(notebook.cells.filter(c=>c.cell_type==='code').every(c=>c.execution_count===null&&c.outputs.length===0));
for(const name of names.filter(n=>n.includes('/.vscode/')))JSON.parse(source(name));
for(let i=246;i>=0;i--){const a=JSON.stringify([...e.snapshot(i)]);assert.equal(a,JSON.stringify([...makeEngine(project).snapshot(i)]),'Reverse seek '+i);}
for(let i=0;i<247;i++){assert.equal(JSON.stringify([...e.snapshot(i)]),JSON.stringify([...makeEngine(project).snapshot(i)]),'Forward seek '+i);}
console.log('PASS: 247 action IDs/timestamps, 22 chapter starts, mentor coverage, atomic generated files, 247 forward and reverse snapshots, 12 exact source files and JSON validation');
