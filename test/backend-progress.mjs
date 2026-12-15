import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, mkdir, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createProgressStore, stateDirectory} from '../lib/progress.js';

async function fixture() {
  const base = await mkdtemp(join(tmpdir(), 'universal-panel-'));
  const cwd = join(base, 'project');
  await mkdir(cwd); await writeFile(join(cwd, 'plan.md'), 'scope'); await writeFile(join(cwd, 'proof.md'), 'proof');
  return {cwd, store: createProgressStore({stateDir: join(base, 'state')})};
}
const report = {title: 'Portable panel', scopeSource: 'plan.md', basis: 'current', expectedRevision: null,
  stages: [{id: 'build', title: 'Build', status: 'accepted', evidence: ['proof.md']}]};

test('invalid-scope identifies the path field without exposing supplied values',async()=>{
 const {cwd,store}=await fixture();
 for(const [field,input] of [['scopeSource',{...report,scopeSource:'../private.md'}],
  ['stages[0].evidence[0]',{...report,stages:[{...report.stages[0],evidence:['private.md:12']}]}]]){
  await assert.rejects(store.report({taskId:'root-1',cwd,input}),e=>e.code==='invalid-scope'&&e.message.includes(field)&&!e.message.includes('private'));
 }
 assert.equal((await store.read({taskId:'root-1',cwd})).available,false);
});

test('stage estimates survive unchanged reports and clear on evidence changes or explicit removal', async () => {
  const {cwd, store} = await fixture();
  const edit={id:'build',title:'Build',status:'partial',note:'Three of five checks passed',evidence:['proof.md']};
  const write=(stage,expectedRevision)=>store.report({taskId:'root-1',cwd,input:{...report,expectedRevision,stages:[stage]}});
  const estimate=async ()=>(await store.read({taskId:'root-1',cwd})).stages[0].estimatePercent;
  let saved=await write({...edit,estimatePercent:60},null);
  assert.equal(await estimate(),60);
  saved=await write(edit,saved.revision);
  assert.equal(await estimate(),60);
  await writeFile(join(cwd,'proof.md'),'changed evidence');
  assert.equal(await estimate(),undefined);
  saved=await write(edit,saved.revision);
  assert.equal(await estimate(),undefined);
  saved=await write({...edit,estimatePercent:55},saved.revision);
  saved=await write({...edit,estimatePercent:null},saved.revision);
  assert.equal(await estimate(),undefined);
  await assert.rejects(()=>write({...edit,estimatePercent:100},saved.revision),/invalid-stage.*estimatePercent/);
});

test('parent IDs survive unrelated updates, allow unlinking and reject cycles or missing parents',async()=>{
 const {cwd,store}=await fixture(),taskId='parent-test';
 const parent={id:'0',title:'Parent',status:'partial',evidence:[]};
 const child={...report.stages[0],parentStageId:'0'};
 const save=(stages,expectedRevision=null)=>store.report({taskId,cwd,input:{...report,stages,expectedRevision}});
 await assert.rejects(save([child]),/parentStageId/);
 await assert.rejects(save([{...parent,parentStageId:'build'},child]),/parentStageId/);
 await assert.rejects(save([{...parent,parentStageId:'0'}]),/parentStageId/);
 const first=await save([parent,child]);
 const second=await save([parent,report.stages[0]],first.revision);
 assert.equal((await store.read({taskId,cwd})).stages[1].parentStageId,'0');
 await save([parent,{...child,parentStageId:null}],second.revision);
 assert.equal((await store.read({taskId,cwd})).stages[1].parentStageId,null);
});
test('stores reports by task and canonical cwd, hashes evidence, and detects changed proof', async () => {
  const {cwd, store} = await fixture();
  const saved = await store.report({taskId: 'root-1', cwd, input: report});
  assert.match(saved.revision, /^[a-f0-9]{64}$/);
  const current = await store.read({taskId: 'root-1', cwd});
  assert.equal(current.available, true); assert.equal(current.stages[0].status, 'accepted');
  await writeFile(join(cwd, 'proof.md'), 'changed');
  const stale = await store.read({taskId: 'root-1', cwd});
  assert.equal(stale.stages[0].status, 'unknown'); assert.equal(stale.stages[0].reportedStatus, 'accepted');
  assert.equal(stale.accepted,0);
  assert.equal(stale.stages[0].reviewSources[0].path,'proof.md');
  assert.match(stale.stages[0].reviewSources[0].savedHash,/^[a-f0-9]{12}$/);
});

test('rejects scope escape and stale concurrent revisions', async () => {
  const {cwd, store} = await fixture();
  await assert.rejects(() => store.report({taskId: 'root-1', cwd, input: {...report, scopeSource: '../outside.md'}}), /invalid-scope/);
  const first = await store.report({taskId: 'root-1', cwd, input: report});
  await assert.rejects(() => store.report({taskId: 'root-1', cwd, input: report}), /already-exists/);
  await store.report({taskId: 'root-1', cwd, input: {...report, expectedRevision: first.revision}});
  await assert.rejects(() => store.report({taskId: 'root-1', cwd, input: {...report, expectedRevision: '0'.repeat(64)}}), /stale-revision/);
});

test('reports omitted evidence and oversized notes with their stage fields', async () => {
  const {cwd, store} = await fixture();
  const {evidence, ...stage} = report.stages[0];
  await assert.rejects(() => store.report({taskId: 'root-1', cwd, input: {...report, stages: [{...stage, note: 'а'.repeat(435)}]}}), /invalid-stage.*stages\[0\]\.note.*stages\[0\]\.evidence/);
});

test('protects the saved plan from an incomplete stage report for the same scope', async () => {
  const {cwd, store} = await fixture();
  const phases = [...report.stages,{id:'next',title:'Next',status:'planned',evidence:[]}];
  const first = await store.report({taskId:'root-1',cwd,input:{...report,stages:phases}});
  const oneStage = {...report, expectedRevision:first.revision, stages:[{...phases[0],status:'in_progress'}]};
  await assert.rejects(() => store.report({taskId:'root-1',cwd,input:oneStage}), /incomplete-stage-report.*mark_task_stage/);
  assert.equal((await store.read({taskId:'root-1',cwd})).total,2);
  await store.report({taskId:'root-1',cwd,input:{...oneStage,replaceStages:true}});
  assert.equal((await store.read({taskId:'root-1',cwd})).total,1);
});

test('DSH_HOME is the DSH directory itself, not a second .dsh segment', () => {
  const before = process.env.DSH_HOME; process.env.DSH_HOME = join(tmpdir(), 'home', '.dsh');
  try { assert.equal(stateDirectory(), join(process.env.DSH_HOME, 'task-panel')); } finally { if (before === undefined) delete process.env.DSH_HOME; else process.env.DSH_HOME = before; }
});

test('uses ~/.dsh/task-panel when DSH_HOME is unset', async () => {
  const before = process.env.DSH_HOME; delete process.env.DSH_HOME;
  try { assert.equal(stateDirectory(), join((await import('node:os')).homedir(), '.dsh', 'task-panel')); } finally { if (before !== undefined) process.env.DSH_HOME = before; }
});

test('requires an own expectedRevision field and keeps review limited to changed or required evidence', async () => {
  const {cwd, store} = await fixture();
  await assert.rejects(() => store.report({taskId: 'root-1', cwd, input: {...report, expectedRevision: undefined}}), /invalid-progress/);
  const saved = await store.report({taskId: 'root-1', cwd, input: {...report, stages: [
    {id: 'planned', title: 'Planned', status: 'planned', evidence: []},
    {id: 'accepted', title: 'Accepted', status: 'accepted', evidence: ['proof.md']},
  ]}});
  assert.match(saved.revision, /^[a-f0-9]{64}$/);
  const current = await store.read({taskId: 'root-1', cwd});
  assert.equal(current.stages[0].needsReview, false);
  assert.equal(current.stages[1].needsReview, false);
  await assert.rejects(() => store.report({taskId: 'root-1', cwd, input: {...report, expectedRevision: undefined}}), /invalid-progress/);
});

test('bounds evidence sources and rejects malformed persisted reports', async () => {
  const {cwd, store} = await fixture();
  const evidence = [];
  for (let i = 0; i < 17; i++) { const name = `proof-${i}.md`; await writeFile(join(cwd, name), 'x'); evidence.push(name); }
  await assert.rejects(() => store.report({taskId: 'root-1', cwd, input: {...report, stages: [{...report.stages[0], evidence: evidence.slice(0, 3)}, ...evidence.slice(3).map((name, index) => ({id: `s-${index}`, title: name, status: 'planned', evidence: [name]}))]}}), /too-many-sources/);
});
