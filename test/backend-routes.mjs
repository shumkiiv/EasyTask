import test from 'node:test';
import assert from 'node:assert/strict';
import {createTaskPanel, handleRpc, registerTaskPanelRoutes} from '../index.js';

test('a blank chat can read and persist the simple replies preference', async () => {
  const stateDir = await mkdtemp(join(tmpdir(), 'panel-brief-style-'));
  const owner = {principal: {kind: 'owner'}};
  const panel = createTaskPanel({}, {stateDir});
  const first = await handleRpc(panel, 'preferences', {}, owner);
  assert.equal(first.ok, true);
  assert.equal(first.value.preferences.simpleReplies, false);
  assert.equal(first.value.preferences.showPercent, true);
  assert.equal(first.value.preferences.showFoldedAgents,true);
  const saved = await handleRpc(panel, 'settings', {expectedRevision:first.value.revision, changes:{simpleReplies:true,showPercent:false,showFoldedAgents:false}}, owner);
  assert.equal(saved.ok, true);
  const restarted = createTaskPanel({}, {stateDir});
  assert.equal((await restarted.preferences()).preferences.showFoldedAgents,false);
  assert.equal((await handleRpc(restarted, 'preferences', {}, owner)).value.preferences.simpleReplies, true);
  assert.equal((await handleRpc(restarted, 'preferences', {}, owner)).value.preferences.showPercent, false);
  assert.equal((await handleRpc(restarted, 'preferences', {}, {principal:{kind:'agent'}})).ok, false);
  assert.equal((await handleRpc(restarted, 'settings', {expectedRevision:saved.value.revision,changes:{simpleReplies:'true'}}, owner)).ok, false);
});
import {mkdtemp, mkdir, readFile, realpath, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

test('a continued goal recovers only the recent matching branch and clears it on a new request',async()=>{
 const {assignmentFocus}=await import('../lib/assignment-focus.js');
 const cwd=await realpath(await mkdtemp(join(tmpdir(),'panel-goal-branch-')));
 await mkdir(join(cwd,'.git'));
 const head=join(cwd,'.git','HEAD');
 const select=name=>writeFile(head,'ref: refs/heads/'+name+'\n');
 await select('codex/power');
 const session={id:'root',header:{cwd,origin:'root'},seq:900};
 const agent={id:session.id,session,status:'running'};
 const report={available:true,basis:'current',revision:'r1',updatedAt:new Date(100).toISOString(),
  stages:['3','7'].map(id=>({id,title:'Этап '+id+'. Проверка',status:'partial'}))};
 const goal={id:'goal1',phase:'active'};
 const events=[
  {seq:12,type:'tool/call',time:200,data:{name:'chain_implement',arguments:JSON.stringify({prompt:'Задача №41 (этапы 3/7 — настройка). Проект, ветка codex/power от main, файлы apps/server и docs/plan.md'})}},
  {seq:302,type:'turn/start'},{seq:733,type:'turn/start'},
  {seq:736,type:'user/message',data:{source:{kind:'subagent-settled'}}},
  {seq:850,type:'tool/call',data:{name:'edit'}}];
 const query={listEvents:async()=>events,readEvent:async({seq,before})=>({events:events.filter(e=>e.seq>=seq-before&&e.seq<=seq)})};
 const ctx={agents:{turnBoundaryOf:()=>({openTurnStartSeq:733})},get:()=>query};
 const read=assignmentFocus(ctx,{});
 const check=()=>read(agent,733,report,goal);
 assert.deepEqual(await check(),{ids:['3','7'],task:'41',continued:true});
 await select('codex/power-extra');
 assert.equal(await check(),null);
 await select('codex/power');
 assert.equal(await read(agent,733,report,{id:'goal1',phase:'paused'}),null);
 assert.equal(await read(agent,733,{...report,revision:'r2',updatedAt:new Date(300).toISOString()},goal),null);
 events.push({seq:901,type:'user/message',data:{source:{kind:'user'}}});session.seq++;
 assert.equal(await check(),null);
 events.pop();events.push({seq:902,type:'goal/change'});session.seq++;
 assert.equal(await read(agent,733,report,{id:'goal2',phase:'active'}),null);
});
test('the current assignment can explain stale progress but can never mark or accept a stage',async()=>{
 const cwd=await realpath(process.cwd());
 const stateDir=await mkdtemp(join(tmpdir(),'panel-hint-'));
 const session={id:'hint',header:{cwd,origin:'root'},seq:701};
 const agent={id:session.id,session,status:'running'};
 let turn=10,reads=0;
 const start=Date.now()-4000;
 const events=[{type:'turn/start',seq:turn,time:start}];
 for(let seq=15;seq<700;seq+=8)events.push({type:'tool/call',seq,data:{name:'edit'}});
 events[1].data={name:'chain_implement',arguments:JSON.stringify({prompt:'Задача №41 (шестой раунд, этапы 3/7 — проверка); секретный текст'})};
 const query={listEvents:async()=>events,readEvent:async({seq,before})=>{
  reads++;return {events:events.filter(e=>e.seq>=seq-before&&e.seq<=seq),target:events.find(e=>e.seq===seq)};
 }};
 const ctx={agents:{get:()=>agent,turnBoundaryOf:()=>({openTurnStartSeq:turn,lastTurn:1})},get:key=>key==='sessionQuery'?query:undefined};
 const panel=createTaskPanel(ctx,{stateDir});
 const stages=['3','7'].map(id=>({id,title:'Этап '+id+'. Проверка',status:'partial',evidence:[]}));
 await panel.progress.report({taskId:agent.id,cwd,input:{title:'Plan',scopeSource:'package.json',expectedRevision:null,stages}});
 events[0].time=Date.now();
 await new Promise(resolve=>setTimeout(resolve,5));
 events[0].time=Date.now();
 const snapshot=await panel.snapshot(agent.id);
 assert.deepEqual(snapshot.assignmentHint,{ids:['3','7'],task:'41'});
 assert.deepEqual(snapshot.activeStages,[]);
 assert.equal(snapshot.progress.accepted,0);
 assert(!JSON.stringify(snapshot).includes('секретный текст'));
 const totalReads=reads;
 await panel.snapshot(agent.id);
 assert.equal(reads,totalReads);
 await panel.markStage({sessionId:agent.id,stageIds:['7']});
 assert.equal((await panel.snapshot(agent.id)).assignmentHint,null);
 turn=710;session.seq=711;events.push({type:'turn/start',seq:turn,time:Date.now()});
 assert.equal((await panel.snapshot(agent.id)).assignmentHint,null);
});

test('a fresh current report shows its only working stage even without an explicit mark', async () => {
  const cwd = await realpath(process.cwd());
  const stateDir = await mkdtemp(join(tmpdir(), 'easytask-fresh-focus-'));
  const session = {id:'root-fresh',header:{cwd,origin:'root'},seq:1};
  const agent = {id:session.id,session,status:'running'};
  let turn = 10;
  let events = [{type:'turn/start',seq:turn,time:Date.now()-10000}];
  const query = {listEvents:async()=>events,readEvent:async()=>({target:{data:{reason:{kind:'completed'}}}})};
  const ctx = {agents:{get:()=>agent,turnBoundaryOf:()=>({openTurnStartSeq:turn,lastTurn:1})},get:key=>key==='sessionQuery'?query:undefined};
  const panel = createTaskPanel(ctx,{stateDir});
  await panel.progress.report({taskId:session.id,cwd,input:{title:'Plan',scopeSource:'package.json',expectedRevision:null,stages:[{id:'one',title:'Work',status:'in_progress',estimatePercent:40,evidence:[]}]}});
  const current = await panel.snapshot(session.id);
  assert.deepEqual(current.activeStages,['one']);
  assert.deepEqual(current.activeStageEstimates,{one:40});
  await panel.markStage({sessionId:session.id,stageIds:[]});
  assert.deepEqual((await panel.snapshot(session.id)).activeStages,[]);
  turn++;
  session.seq++;
  events=[{type:'turn/start',seq:turn,time:Date.parse(current.progress.updatedAt)+1}];
  await new Promise(resolve=>setTimeout(resolve,5));
  assert.deepEqual((await panel.snapshot(session.id)).activeStages,[]);
});

function context() {
  const session = {id: 'root-1', header: {cwd: process.cwd(), origin: 'root'}};
  const agent = {id: 'root-1', session, status: 'idle'};
  return {agents: {get: id => id === 'root-1' ? agent : undefined}, get: () => undefined,
    connection: {fetch: {register: route => { context.routes.set(route.path, route); return () => context.routes.delete(route.path); }}}, effect: fn => fn()};
}
test('owner routes reject agents while a panel without adapters remains usable', async () => {
  const ctx = context(); context.routes = new Map();
  const panel = createTaskPanel(ctx, {stateDir: await import('node:os').then(x => x.tmpdir()), adapters: []});
  const denied = await handleRpc(panel, 'snapshot', {sessionId: 'root-1'}, {principal: {kind: 'agent'}});
  assert.equal(denied.ok, false); assert.equal(denied.error.code, 'forbidden');
  const value = await panel.snapshot('root-1'); assert.equal(value.adapters.length, 0); assert.equal(value.budget, null);
  registerTaskPanelRoutes(ctx, panel); assert.equal(context.routes.size, 8);
  const route = context.routes.get('/api/task-panel-v1/snapshot');
  const request = new Request('http://localhost/', {method: 'POST', body: JSON.stringify({type: 'client-request', rpcId: 'x', method: 'task-panel-v1/snapshot', payload: {sessionId: 'root-1'}})});
  assert.equal((await route.fetch(request)).status, 200);
});
test('stage display is saved for the selected chat and its report survives hiding it',async()=>{
  const ctx=context(),owner={principal:{kind:'owner'}};
  const stateDir=await mkdtemp(join(tmpdir(),'panel-stage-display-'));
  const cwd=await realpath(process.cwd());
  const panel=createTaskPanel(ctx,{stateDir});
  await panel.progress.report({taskId:'root-1',cwd,input:{title:'Plan',scopeSource:'package.json',expectedRevision:null,
    stages:[{id:'one',title:'Work',status:'planned',evidence:[]}]}});
  assert.equal((await panel.snapshot('root-1')).stagesVisible,undefined);
  assert.equal((await handleRpc(panel,'stage-display',{sessionId:'root-1',enabled:false},owner)).ok,true);
  const restarted=createTaskPanel(ctx,{stateDir});
  const hidden=await restarted.snapshot('root-1');
  assert.equal(hidden.stagesVisible,false);
  assert.equal(hidden.progress.stages[0].id,'one');
  assert.equal((await handleRpc(restarted,'stage-display',{sessionId:'root-1',enabled:'true'},owner)).ok,false);
  assert.equal((await handleRpc(restarted,'stage-display',{sessionId:'unknown',enabled:true},owner)).ok,false);
  assert.equal((await handleRpc(restarted,'stage-display',{sessionId:'root-1',enabled:true},owner)).ok,true);
  assert.equal((await restarted.snapshot('root-1')).stagesVisible,true);
});
test('the owner snapshot exposes native goal state without its objective',async()=>{
 const ctx=context();
 ctx.goals={get:()=>({id:'goal-1',revision:2,phase:'blocked',activation:'disarmed',objective:'private text'})};
 ctx.get=key=>key==='goals'?ctx.goals:undefined;
 const panel=createTaskPanel(ctx,{stateDir:await mkdtemp(join(tmpdir(),'panel-goal-'))});
 assert.deepEqual((await panel.snapshot('root-1')).goal,{id:'goal-1',revision:2,phase:'blocked',activation:'disarmed'});
 ctx.goals.get=()=>({id:'goal-1',phase:'active',roundsStarted:39,maxGoalRounds:40});
  const counted=(await panel.snapshot('root-1')).goal;
  assert.equal(counted.maxGoalRounds-counted.roundsStarted,1);
  Object.defineProperty(ctx,'goals',{get(){throw Error('service unavailable');}});
 assert.equal((await panel.snapshot('root-1')).goal,undefined);
});

test('active stages are stored separately and expire when the active turn changes',async()=>{
 const cwd=await mkdtemp(join(tmpdir(),'panel-activity-project-'));
 const stateDir=await mkdtemp(join(tmpdir(),'panel-activity-store-'));
 await writeFile(join(cwd,'PLAN.md'),'# Plan');
 const session={id:'root-activity',header:{cwd,origin:'root'}}, agent={id:session.id,session,status:'running'};
 let turn=10;
 const tools=[];
 const ctx={agents:{get:id=>id===session.id?agent:undefined,turnBoundaryOf:()=>({openTurnStartSeq:turn,lastTurn:1})},get:()=>undefined,tools:{register:tool=>tools.push(tool)},effect:fn=>fn()};
 const panel=createTaskPanel(ctx,{stateDir});
 await panel.progress.report({taskId:session.id,cwd,input:{title:'Plan',scopeSource:'PLAN.md',basis:'historical',expectedRevision:null,stages:[{id:'three',title:'Repair',status:'blocked',evidence:[]}]}});
 const before=await panel.snapshot(session.id);
 assert.equal(before.progress.basis,'historical');
 assert.deepEqual(before.activeStages,[]);
 await panel.registerTools();
 const tool=tools.find(item=>item.name==='mark_task_stage');
 await assert.rejects(()=>tool.execute({stageIds:['unlisted']},{agent}),/unknown-stage/);
 await assert.rejects(()=>tool.execute({stageIds:['three'],stageEstimates:[{stageId:'other',percent:42}]},{agent}),/invalid-stage-estimates/);
 await assert.rejects(()=>tool.execute({stageIds:['three'],stageEstimates:[{stageId:'three',percent:100}]},{agent}),/invalid-stage-estimates/);
 await tool.execute({stageIds:['three'],stageEstimates:[{stageId:'three',percent:42}]},{agent});
 const active=await panel.snapshot(session.id);
 assert.deepEqual(active.activeStages,['three']);
 assert.deepEqual(active.activeStageEstimates,{three:42});
 assert.equal(active.progress.revision,before.progress.revision);
 assert.equal(active.progress.stages[0].status,'blocked');
 turn++;
 const expired=await panel.snapshot(session.id);
 assert.deepEqual(expired.activeStages,[]);
 assert.deepEqual(expired.activeStageEstimates,{});
});

test('agent tools bind cwd/session and reject subagent reporting', async () => {
  const registered = []; const cwd = process.cwd();
  const ctx = {tools: {register: value => { registered.push(value); return () => {}; }}, effect: fn => fn(), agents: {get: () => undefined}, get: () => undefined};
  const panel = createTaskPanel(ctx, {stateDir: await mkdtemp(join(tmpdir(), 'panel-tool-')), adapters: []});
  await panel.registerTools();
  const reportTool = registered.find(x => x.name === 'report_task_progress');
  await assert.rejects(() => reportTool.execute({title: 'x', scopeSource: 'x', stages: [], expectedRevision: null}, {agent: {id: 'child', session: {header: {origin: 'subagent', cwd}}}}), /root-session-only/);
});

test('reload recovers a unique branch assignment from this turn and ignores compacted history',async()=>{
 const cwd=await mkdtemp(join(tmpdir(),'panel-branch-'));
 const stateDir=await mkdtemp(join(tmpdir(),'panel-branch-store-'));
 await writeFile(join(cwd,'plan.md'),'Plan');
 const root={id:'root',status:'idle',session:{id:'root',header:{cwd,origin:'root'}}};
 const child={id:'child',status:'running',session:{id:'child',header:{cwd,origin:'subagent',parentSession:'root'}}};
 let turn=10,reads=0;
 const query={listEvents:async id=>id==='child'?[9,11,12].map(seq=>({type:'user/message',seq})):[],
  readEvent:async({seq})=>{reads++;return {target:{type:'user/message',data:{
   source:seq===12?{kind:'compact-checkpoint'}:{kind:'agent-message',form:'relay',senderSessionId:'root'},
   content:[{type:'text',text:'Agent lead sent a message: '},{type:'text',text:seq===11?'Проверь codex/line-period-12':'[stage:wrong]'}]}}};}};
 const ctx={agents:{get:id=>id==='child'?child:root,list:()=>[root,child],turnBoundaryOf:s=>({openTurnStartSeq:s===child.session?turn:null})},get:key=>key==='sessionQuery'?query:undefined};
 const panel=createTaskPanel(ctx,{stateDir});
 const stage={id:'task',title:'Task',status:'in_progress',note:'В работе на ветке codex/line-period-12: проверка',evidence:[]};
 const input={title:'Plan',scopeSource:'plan.md',expectedRevision:null,stages:[stage]};
 const first=await panel.progress.report({taskId:'root',cwd,input});
 assert.deepEqual((await panel.snapshot('root')).branchStages,['task']);
 assert.deepEqual((await panel.snapshot('root')).backgroundStages,{task:1});
 assert.equal(reads,2);
 await panel.progress.report({taskId:'root',cwd,input:{...input,expectedRevision:first.revision,stages:[stage,{...stage,id:'other'}]}});
 assert.deepEqual((await panel.snapshot('root')).backgroundStages,{});
 turn=13;
 assert.deepEqual((await panel.snapshot('root')).backgroundStages,{});
});
test('a running subagent marks its own turn without changing the root report or the root timer',async()=>{
 const cwd=await mkdtemp(join(tmpdir(),'panel-background-project-'));
 const stateDir=await mkdtemp(join(tmpdir(),'panel-background-store-'));
 await writeFile(join(cwd,'PLAN.md'),'# Plan');
 const agent=(id,status,origin,parentSession)=>({id,status,session:{id,header:{cwd,origin,parentSession}}});
 const root=agent('root','idle','root'), other=agent('other','idle','root');
 const child=agent('child','running','subagent',root.id), unmarked=agent('unmarked','running','subagent',root.id);
 const unrelated=agent('unrelated','running','subagent',other.id);
 const agents=new Map([root,other,child,unmarked,unrelated].map(a=>[a.id,a]));
 const turns=new Map([[child.id,10],[unmarked.id,11],[unrelated.id,12]]), tools=[];
 const ctx={agents:{get:id=>agents.get(id),list:()=>[...agents.values()],turnBoundaryOf:s=>({openTurnStartSeq:turns.get(s.id)})},tools:{register:tool=>tools.push(tool)},get:()=>undefined};
 const now=Date.now();
 ctx.get=name=>name==='sessionQuery'?{listEvents:async id=>id==='root'?[{type:'turn/start',seq:1,time:now-90000},{type:'turn/end',seq:2,time:now-40000}]:[{type:'turn/start',seq:turns.get(id),time:now-(id==='child'?60000:10000)}],readEvent:async()=>({target:{data:{}}})}:undefined;
 const panel=createTaskPanel(ctx,{stateDir});
 const input={title:'Plan',scopeSource:'PLAN.md',expectedRevision:null,stages:[{id:'review',title:'Review',status:'verification',evidence:['PLAN.md']}]};
 await panel.progress.report({taskId:root.id,cwd,input});
 await panel.progress.report({taskId:other.id,cwd,input});
 const before=await panel.snapshot(root.id);
 assert.equal(before.runningSubagents,2);
 assert(before.agentSeconds>=60&&before.agentSeconds<70);
 assert(before.taskSeconds>=90&&before.taskSeconds<100);
 assert.deepEqual(before.agentBadges.map(a=>a.number),[1,2]);
 const originalList=ctx.agents.list;
 ctx.agents.list=()=>originalList().reverse();
 assert.deepEqual((await panel.snapshot(root.id)).agentBadges,before.agentBadges);
 ctx.agents.list=originalList;
 const assign=text=>panel.observeAssignment(child.session,{type:'user/message',data:{source:{kind:'user'},content:[{type:'text',text}]}});
 assign('[stage:review] Check');
 assert.deepEqual((await panel.snapshot(root.id)).backgroundStages,{review:1});
 assign('[stages:review,missing] unknown stage');
 assert.deepEqual((await panel.snapshot(root.id)).backgroundStages,{});
 assign('Do not infer stage from [stage:review] in quoted content');
 assert.deepEqual((await panel.snapshot(root.id)).backgroundStages,{});
 const relay=senderSessionId=>panel.observeAssignment(child.session,{type:'user/message',data:{
  source:{kind:'agent-message',form:'relay',senderSessionId},
  content:[{type:'text',text:'Agent lead sent a message: '},{type:'text',text:'[stage:review] follow up'}]}});
 relay('other');
 assert.deepEqual((await panel.snapshot(root.id)).backgroundAssignments,[]);
 relay(root.id);
 assert.deepEqual((await panel.snapshot(root.id)).backgroundAssignments,[['review']]);
 assign('[stage:review] Test turn boundary');
 turns.set(child.id,12);
 assert.deepEqual((await panel.snapshot(root.id)).backgroundStages,{});
 turns.set(child.id,10);
 panel.observeAssignment(child.session,{type:'turn/end'});
 assert.deepEqual((await panel.snapshot(root.id)).backgroundStages,{});
 assert.deepEqual(before.backgroundStages,{});
 await panel.registerTools();
 const mark=tools.find(tool=>tool.name==='mark_task_stage');
 await assert.rejects(()=>mark.execute({stageIds:['unlisted']},{agent:child}),/unknown-stage/);
 await assert.rejects(()=>panel.markStage({sessionId:child.id,stageIds:['review']}),/root-session-only/);
 assign('[stage:review] delegated');
 await mark.execute({stageIds:[]},{agent:child});
 assert.deepEqual((await panel.snapshot(root.id)).backgroundStages,{});
 await mark.execute({stageIds:['review'],sessionId:other.id},{agent:child});
 await mark.execute({stageIds:['review']},{agent:unrelated});
 const current=await panel.snapshot(root.id);
 assert.deepEqual(current.backgroundStages,{review:1});
 assert.deepEqual(current.agentBadges.map(({number,stageIds})=>({number,stageIds})),[{number:1,stageIds:['review']},{number:2,stageIds:[]}]);
 assert.notEqual(current.agentBadges[0].alias,current.agentBadges[1].alias);
 assert.notEqual(current.agentBadges[0].icon,current.agentBadges[1].icon);
 assert(current.agentBadges.every(x=>Number.isInteger(x.icon)&&x.icon>=0&&x.icon<24));
 child.status='idle';
 assert.deepEqual((await panel.snapshot(root.id)).agentBadges,[current.agentBadges[1]]);
 child.status='running';
 assert.equal(current.progress.revision,before.progress.revision);
 assert.equal(current.progress.stages[0].status,'verification');
 assert.equal(current.requestTiming.running,false);
 assert.deepEqual(current.activeStages,[]);
 turns.set(child.id,13);
 assert.deepEqual((await panel.snapshot(root.id)).backgroundStages,{});
 await mark.execute({stageIds:['review']},{agent:child});
 await panel.progress.report({taskId:root.id,cwd,input:{...input,expectedRevision:current.progress.revision,stages:[{...input.stages[0],note:'New evidence reviewed'}]}});
 const updated=await panel.snapshot(root.id);
 assert.deepEqual(updated.backgroundStages,{review:1});
 await panel.progress.report({taskId:root.id,cwd,input:{...input,expectedRevision:updated.progress.revision,stages:[{...input.stages[0],title:'New scope for follow-up'}]}});
 assert.deepEqual((await panel.snapshot(root.id)).backgroundStages,{});
 await mark.execute({stageIds:['review']},{agent:child});
 child.status='idle';
 const finished=await panel.snapshot(root.id);
 assert.equal(finished.runningSubagents,1);
 assert.deepEqual(finished.backgroundStages,{});
});

test('read tool resolves nested child sessions to the current root', async () => {
  const registered = []; const cwd = process.cwd(), stateDir = await mkdtemp(join(tmpdir(), 'panel-root-'));
  const root = {id: 'root-1', session: {id: 'root-1', header: {cwd, origin: 'root'}}};
  const parent = {id: 'parent', session: {id: 'parent', header: {cwd, origin: 'subagent', parentSession: 'root-1'}}};
  const child = {id: 'child', session: {id: 'child', header: {cwd, origin: 'subagent', parentSession: 'parent'}}};
  const agents = new Map([[root.id, root], [parent.id, parent], [child.id, child]]);
  const ctx = {tools: {register: value => { registered.push(value); return () => {}; }}, effect: fn => fn(), agents: {get: id => agents.get(id)}, get: () => undefined};
  const panel = createTaskPanel(ctx, {stateDir, adapters: []});
  await panel.progress.report({taskId: 'root-1', cwd, input: {title: 'root', scopeSource: 'package.json', expectedRevision: null, stages: [{id: 's', title: 'S', status: 'planned', evidence: []}]}});
  await panel.registerTools();
  const getTool = registered.find(x => x.name === 'get_task_progress');
  const value = JSON.parse((await getTool.execute({}, {agent: child})).text);
  assert.equal(value.available, true); assert.equal(value.taskId, 'root-1');
   const note=content=>({type:'user/message',data:{source:{kind:'user'},content}});
   const header='Границы проверки. Передай их всем субагентам.';
   const footer='\n\nУточни детали по черновику, чату и проекту. Не выдумывай права';
   const get=async agent=>JSON.parse((await getTool.execute({}, {agent})).text);
   assert.equal(value.testScope,undefined);
   panel.observeAssignment(root.session,note([{type:'text',text:'Задача\n\n'+header+footer}]));
   assert.match((await get(child)).testScope,/имитаторы/);
   panel.observeAssignment(root.session,note('Продолжай'));
   assert.match((await get(root)).testScope,/обязательные проверки/);
   panel.observeAssignment(root.session,note('Обычная задача'+footer));
   assert.equal((await get(child)).testScope,undefined);
   ctx.get=k=>k==='sessionQuery'?{listEvents:async()=>[{seq:1,type:'user/message'}],readEvent:async()=>({target:note(header+footer)})}:undefined;
   const restored=createTaskPanel(ctx,{stateDir,adapters:[]});
   registered.length=0;
   await restored.registerTools();
   assert.match(JSON.parse((await registered.find(x=>x.name==='get_task_progress').execute({}, {agent:child})).text).testScope,/результат/);
});

test('settings use revision CAS and configured adapters own confirmed budget operations', async () => {
  const ctx = context(), stateDir = await mkdtemp(join(tmpdir(), 'panel-settings-')); let received;
  const service = {snapshot: async () => ({available: true, revision: 'a'.repeat(64), canReset: true, actions: {reset: {label: 'Reset'}}}), reset: async payload => { received = payload; return {applied: true, duplicate: false}; }};
  ctx.get = key => key === 'taskPanelBudget' ? service : undefined;
  const panel = createTaskPanel(ctx, {stateDir, adapters: [{id: 'legacy', service: 'taskPanelBudget', label: 'Legacy'}], budgetAdapterId: 'legacy'});
  const first = await panel.snapshot('root-1'); assert.equal(first.preferences.budgetAdapterId, 'legacy'); assert.equal(first.budget.revision, 'a'.repeat(64));
  const saved = await panel.saveSettings({expectedRevision: first.settingsRevision, changes: {language: 'en'}}); assert.equal(saved.preferences.language, 'en');
  await assert.rejects(() => panel.saveSettings({expectedRevision: first.settingsRevision, changes: {language: 'ru'}}), /stale-settings/);
  await panel.budget({sessionId: 'root-1', adapterId: 'legacy', action: 'reset', confirmed: true, requestId: '123e4567-e89b-12d3-a456-426614174000', revision: 'opaque/revision:1'});
  assert.deepEqual(received, {sessionId: 'root-1', requestId: '123e4567-e89b-12d3-a456-426614174000', revision: 'opaque/revision:1', confirmed: true});
});

test('rejects bad saved preferences, missing root parents, and non-exact limits', async () => {
  const ctx = context(), stateDir = await mkdtemp(join(tmpdir(), 'panel-validation-'));
  const service = {snapshot: async () => ({available: true}), adjust: async () => ({applied: true})};
  ctx.get = key => key === 'service' ? service : undefined;
  const panel = createTaskPanel(ctx, {stateDir, adapters: [{id: 'adapter', service: 'service', label: 'Adapter'}], budgetAdapterId: 'adapter'});
  const first = await panel.snapshot('root-1');
  await assert.rejects(() => panel.saveSettings({expectedRevision: first.settingsRevision, changes: {language: 'xx'}}), /invalid-settings/);
  await assert.rejects(() => panel.budget({sessionId: 'root-1', adapterId: 'adapter', action: 'adjust', confirmed: true, requestId: '123e4567-e89b-12d3-a456-426614174000', revision: 'r', limits: {budgetSeconds: 1, maxCycles: 2, extra: 3}}), /invalid-limits/);
  ctx.agents.get = id => id === 'child' ? {id: 'child', session: {id: 'child', header: {cwd: process.cwd(), origin: 'subagent', parentSession: 'gone'}}} : undefined;
  await assert.rejects(() => panel.snapshot('child'), /unknown-parent/);
});

test('forwards strictly validated deferred actions without controller semantics', async () => {
  const ctx = context(), stateDir = await mkdtemp(join(tmpdir(), 'panel-defer-')); const calls = [];
  const service = {
    snapshot: async () => ({available: true, pending: {id: '123e4567-e89b-12d3-a456-426614174000'}, canDefer: true, actions: {defer: {label: 'Defer'}}}),
    defer: async payload => { calls.push(['defer', payload]); return {queued: true, duplicate: false}; },
    cancelDeferred: async payload => { calls.push(['cancel', payload]); return {cancelled: true, duplicate: false}; },
  };
  ctx.get = key => key === 'service' ? service : undefined;
  const panel = createTaskPanel(ctx, {stateDir, adapters: [{id: 'adapter', service: 'service', label: 'Adapter'}], budgetAdapterId: 'adapter'});
  const requestId = '123e4567-e89b-12d3-a456-426614174001';
  await panel.budget({sessionId: 'root-1', adapterId: 'adapter', action: 'defer', confirmed: true, requestId, revision: 'v1', additions: {seconds: 60, cycles: 0}, resumeAfter: false});
  await panel.budget({sessionId: 'root-1', adapterId: 'adapter', action: 'cancelDeferred', confirmed: true, requestId, revision: 'v2', pendingId: '123e4567-e89b-12d3-a456-426614174000'});
  assert.deepEqual(calls, [
    ['defer', {sessionId: 'root-1', requestId, revision: 'v1', confirmed: true, additions: {seconds: 60, cycles: 0}, resumeAfter: false}],
    ['cancel', {sessionId: 'root-1', requestId, revision: 'v2', confirmed: true, pendingId: '123e4567-e89b-12d3-a456-426614174000'}],
  ]);
  await assert.rejects(() => panel.budget({sessionId: 'root-1', adapterId: 'adapter', action: 'defer', confirmed: true, requestId, revision: 'v1', additions: {seconds: 0, cycles: 0}, resumeAfter: false}), /invalid-limits/);
});

test('budget rejects a child found only through the session registry', async () => {
  const stateDir = await mkdtemp(join(tmpdir(), 'panel-cold-child-')); let called = false;
  const sessions = new Map([['child', {id: 'child', header: {cwd: process.cwd(), origin: 'subagent', parentSession: 'root-1'}}]]);
  const ctx = {agents: {get: () => undefined}, get: key => key === 'sessions' ? sessions : key === 'service' ? {reset: async () => { called = true; return {applied: true, duplicate: false}; }} : undefined};
  const panel = createTaskPanel(ctx, {stateDir, adapters: [{id: 'adapter', service: 'service', label: 'Adapter'}], budgetAdapterId: 'adapter'});
  await assert.rejects(() => panel.budget({sessionId: 'child', adapterId: 'adapter', action: 'reset', confirmed: true, requestId: '123e4567-e89b-12d3-a456-426614174000', revision: 'v1'}), /child-session/);
  assert.equal(called, false);
});

test('cold session ancestry reads the persisted root report', async () => {
  const stateDir = await mkdtemp(join(tmpdir(), 'panel-cold-root-')), cwd = process.cwd();
  const sessions = new Map([
    ['root-1', {id: 'root-1', header: {cwd, origin: 'root'}}],
    ['child', {id: 'child', header: {cwd, origin: 'subagent', parentSession: 'root-1'}}],
  ]);
  const ctx = {agents: {get: () => undefined}, get: key => key === 'sessions' ? sessions : undefined};
  const panel = createTaskPanel(ctx, {stateDir, adapters: []});
  await panel.progress.report({taskId: 'root-1', cwd, input: {title: 'root', scopeSource: 'package.json', expectedRevision: null, stages: [{id: 's', title: 'S', status: 'planned', evidence: []}]}});
  assert.equal((await panel.snapshot('child')).progress.taskId, 'root-1');
});

test('normalizes an adapter removed after preferences were saved', async () => {
  const ctx = context(), stateDir = await mkdtemp(join(tmpdir(), 'panel-stale-adapter-'));
  await mkdir(stateDir, {recursive: true}); await writeFile(join(stateDir, 'settings.json'), JSON.stringify({preferences: {showProgress: false, showBudget: true, showTiming: false, budgetAdapterId: 'removed', language: 'ru'}}));
  const panel = createTaskPanel(ctx, {stateDir, adapters: []}); const snapshot = await panel.snapshot('root-1');
  assert.equal(snapshot.preferences.budgetAdapterId, ''); assert.equal(snapshot.preferences.showProgress, false); assert.equal(snapshot.preferences.language, 'ru');
  await assert.rejects(() => panel.saveSettings({expectedRevision: snapshot.settingsRevision, changes: {budgetAdapterId: 'removed'}}), /invalid-settings/);
});

test('appearance defaults legacy preferences, persists round trips, and rejects invalid enum values', async () => {
  const ctx = context(), stateDir = await mkdtemp(join(tmpdir(), 'panel-appearance-'));
  await mkdir(stateDir, {recursive: true});
  const legacy = JSON.stringify({preferences: {showProgress: false, showBudget: true, showTiming: false, budgetAdapterId: '', language: 'ru'}});
  const settingsPath = join(stateDir, 'settings.json');
  await writeFile(settingsPath, legacy);
  const panel = createTaskPanel(ctx, {stateDir, adapters: []});
  const first = await panel.snapshot('root-1');
  assert.equal(first.preferences.appearance, 'balanced');
  assert.equal(await readFile(settingsPath, 'utf8'), legacy);
  const saved = await panel.saveSettings({expectedRevision: first.settingsRevision, changes: {appearance: 'detailed'}});
  assert.equal(saved.preferences.appearance, 'detailed');
  const reloaded = createTaskPanel(ctx, {stateDir, adapters: []});
  assert.equal((await reloaded.snapshot('root-1')).preferences.appearance, 'detailed');
  await assert.rejects(() => panel.saveSettings({expectedRevision: saved.revision, changes: {appearance: 'verbose'}}), /invalid-settings/);
  assert.throws(() => createTaskPanel(ctx, {stateDir, adapters: [], appearance: 'verbose'}), /invalid-settings/);
  const compact = createTaskPanel(ctx, {stateDir: await mkdtemp(join(tmpdir(), 'panel-compact-')), adapters: [], appearance: 'compact'});
  assert.equal((await compact.snapshot('root-1')).preferences.appearance, 'compact');
});

test('RPC preserves request identity after an adapter outcome becomes unknown', async () => {
  const ctx = context(), stateDir = await mkdtemp(join(tmpdir(), 'panel-unknown-'));
  ctx.get = key => key === 'service' ? {reset: async () => { throw Object.assign(new Error('transport'), {code: 'adapter-transport'}); }} : undefined;
  const panel = createTaskPanel(ctx, {stateDir, adapters: [{id: 'adapter', service: 'service', label: 'Adapter'}], budgetAdapterId: 'adapter'});
  const result = await handleRpc(panel, 'budget', {sessionId: 'root-1', adapterId: 'adapter', action: 'reset', confirmed: true, requestId: '123e4567-e89b-12d3-a456-426614174000', revision: 'v1'}, {principal: {kind: 'owner'}});
  assert.equal(result.ok, false); assert.equal(result.error.details.outcome, 'unknown'); assert.equal(result.error.details.preserveRequestId, true);
});

test('malformed adapter results are unknown while explicit definitive failures are retry-clear', async () => {
  const input = {sessionId: 'root-1', adapterId: 'adapter', action: 'reset', confirmed: true, requestId: '123e4567-e89b-12d3-a456-426614174000', revision: 'v1'};
  const malformedCtx = context(), malformedState = await mkdtemp(join(tmpdir(), 'panel-malformed-'));
  malformedCtx.get = key => key === 'service' ? {reset: async () => ({applied: true})} : undefined;
  const malformed = createTaskPanel(malformedCtx, {stateDir: malformedState, adapters: [{id: 'adapter', service: 'service', label: 'Adapter'}], budgetAdapterId: 'adapter'});
  const unknown = await handleRpc(malformed, 'budget', input, {principal: {kind: 'owner'}});
  assert.equal(unknown.error.details.outcome, 'unknown');
  const deniedCtx = context(), deniedState = await mkdtemp(join(tmpdir(), 'panel-definitive-'));
  deniedCtx.get = key => key === 'service' ? {reset: async () => { throw Object.assign(new Error('denied'), {code: 'denied', definitive: true}); }} : undefined;
  const denied = createTaskPanel(deniedCtx, {stateDir: deniedState, adapters: [{id: 'adapter', service: 'service', label: 'Adapter'}], budgetAdapterId: 'adapter'});
  assert.deepEqual((await handleRpc(denied, 'budget', input, {principal: {kind: 'owner'}})).error.details, {});
});

test('rejects an invalid default adapter configuration at construction', () => {
  assert.throws(() => createTaskPanel(context(), {adapters: [], budgetAdapterId: 'missing'}), /invalid-settings/);
});

test('snapshot uses the native root turn boundary even without request timing', async () => {
  const ctx = context(), root = ctx.agents.get('root-1').session;
  let boundary = {openTurnStartSeq: null, lastTurn: 0};
  ctx.agents.turnBoundaryOf = session => { assert.equal(session, root); return boundary; };
  const panel = createTaskPanel(ctx, {stateDir: await mkdtemp(join(tmpdir(), 'panel-first-turn-')), adapters: []});
  assert.equal((await panel.snapshot('root-1')).taskStarted, false);
  boundary = {openTurnStartSeq: 5, lastTurn: 0};
  assert.equal((await panel.snapshot('root-1')).taskStarted, true);
  boundary = {openTurnStartSeq: null, lastTurn: 1};
  assert.equal((await panel.snapshot('root-1')).taskStarted, true);
});

test('budget selection belongs to the host and overrides a legacy user preference', async () => {
  const ctx = context(), stateDir = await mkdtemp(join(tmpdir(), 'panel-host-budget-'));
  const services = {
    hostBudget: {snapshot: async () => ({available:true, revision:'host'})},
    previousBudget: {snapshot: async () => ({available:true, revision:'previous'})},
  };
  ctx.get = name => services[name];
  await writeFile(join(stateDir,'settings.json'),JSON.stringify({preferences:{budgetAdapterId:'old',language:'ru'}}));
  const adapters = [{id:'current',service:'hostBudget',label:'Current'},{id:'old',service:'previousBudget',label:'Old'}];
  const panel = createTaskPanel(ctx,{stateDir,adapters,budgetAdapterId:'current'});
  const data = await panel.snapshot('root-1');
  assert.equal(data.budget.revision,'host');
  assert.equal(data.preferences.language,'ru');
  await assert.rejects(() => panel.saveSettings({expectedRevision:data.settingsRevision,changes:{budgetAdapterId:'old'}}),/invalid-settings/);
  const automatic = createTaskPanel(ctx,{stateDir,adapters:[adapters[0]]});
  assert.equal((await automatic.snapshot('root-1')).budget.revision,'host');
  const ambiguous = createTaskPanel(ctx,{stateDir,adapters});
  assert.equal((await ambiguous.snapshot('root-1')).budget,null);
});

test('the progress tool accepts a provider-encoded null only for the initial report', async () => {
  const cwd = await mkdtemp(join(tmpdir(), 'panel-first-report-source-'));
  await writeFile(join(cwd, 'PLAN.md'), '# Plan');
  const stateDir = await mkdtemp(join(tmpdir(), 'panel-first-report-store-'));
  const registered = [];
  const ctx = {tools: {register: tool => registered.push(tool)}, effect: fn => fn()};
  const panel = createTaskPanel(ctx, {stateDir, adapters: []});
  await panel.registerTools();
  const report = registered.find(tool => tool.name === 'report_task_progress');
  const exec = {agent: {id: 'root-1', session: {header: {cwd}}}};
  const input = {
    title: 'Plan', scopeSource: 'PLAN.md', expectedRevision: 'null',
    stages: [{id:'s', title:'Stage', status:'planned', role:'review', evidence:[]}],
  };
  const created = JSON.parse((await report.execute(input, exec)).text);
  assert.match(created.revision,/^r-[a-f0-9]{24}$/);
  await assert.rejects(() => report.execute(input,exec), /already-exists/);
  const updated = JSON.parse((await report.execute({...input, title:'Updated', expectedRevision:created.revision},exec)).text);
  assert.notEqual(updated.revision,created.revision);
  const saved = await panel.progress.read({taskId:'root-1',cwd});
  assert.equal(saved.stages[0].role,'review');
  await assert.rejects(() => report.execute({...input,expectedRevision:updated.revision,stages:[{...input.stages[0],role:'unsupported'}]},exec),/invalid-stage/);
});

test('agent tools expose a short revision and reject mangled or stale updates without overwriting progress', async () => {
  const cwd = await mkdtemp(join(tmpdir(), 'panel-agent-revision-'));
  await writeFile(join(cwd, 'PLAN.md'), '# Plan');
  const registered = [];
  const agent = {id: 'root-1', session: {header: {cwd, origin: 'root'}}};
  const ctx = {agents: {get: () => agent}, tools: {register: tool => registered.push(tool)}, effect: fn => fn()};
  const panel = createTaskPanel(ctx, {stateDir: await mkdtemp(join(tmpdir(), 'panel-agent-revision-state-'))});
  await panel.registerTools();
  const read = registered.find(tool => tool.name === 'get_task_progress');
  const report = registered.find(tool => tool.name === 'report_task_progress');
  const exec = {agent};
  const input = {title: 'Plan', scopeSource: 'PLAN.md', expectedRevision: null, stages: [{id:'s', title:'Stage', status:'planned', evidence:[]}]};
  const initial = JSON.parse((await read.execute({}, exec)).text);
  assert.equal(initial.reason, 'not-recorded');
  assert.equal(initial.firstReport.expectedRevision, null);
  assert.match(initial.firstReport.hint, /report_task_progress.*scopeSource.*invalid-scope/);
  await report.execute(input, exec);
  const snapshot = JSON.parse((await read.execute({}, exec)).text);
  assert.equal(snapshot.firstReport, undefined);
  assert.match(snapshot.revision, /^r-[a-f0-9]{24}$/);
  await assert.rejects(() => report.execute({...input, expectedRevision:'a'.repeat(47)}, exec), /invalid-revision-format.*get_task_progress/);
  const update = JSON.parse((await report.execute({...input, expectedRevision:snapshot.revision, stages:[{...input.stages[0],status:'in_progress'}]}, exec)).text);
  assert.match(update.revision, /^r-[a-f0-9]{24}$/);
  await assert.rejects(() => report.execute({...input, expectedRevision:snapshot.revision}, exec), /stale-revision/);
  assert.equal((await panel.progress.read({taskId:agent.id,cwd})).stages[0].status,'in_progress');
  const stages=[{...input.stages[0],status:'accepted'},{id:'other',title:'Other',status:'accepted',evidence:['PLAN.md']}];
  const saved=JSON.parse((await report.execute({...input,expectedRevision:update.revision,stages},exec)).text);
  assert.deepEqual(saved.missingEvidence,['s']);
  const check=JSON.parse((await read.execute({},exec)).text);
  assert.deepEqual(check.missingEvidence,['s']);assert.match(check.hint,/не запускай повторные проверки/);
  assert.equal(check.stages[0].status,'unknown');assert.equal(check.stages[1].status,'accepted');
  stages[0].evidence=['PLAN.md'];
  const fixed=JSON.parse((await report.execute({...input,expectedRevision:check.revision,stages},exec)).text);
  assert.equal(fixed.missingEvidence,undefined);
  assert.equal(JSON.parse((await read.execute({},exec)).text).accepted,2);
});

test('whole plan checks required IDs, proof, ongoing work and preserves native controls',async()=>{
 const {registerGlobalPlanGuard}=await import('../index.js');
 let handler,objective='[EasyTask:global] [stages:0,1]';
 const stage=id=>({id,status:'accepted',evidence:['proof.md']});
 const snapshot={progress:{available:true,basis:'current',stages:[stage('0')]}};
 const ctx={on:(name,fn)=>{assert.equal(name,'tools/execute');handler=fn;},goals:{get:()=>({objective})}};
 registerGlobalPlanGuard(ctx,{snapshot:async()=>snapshot});
 const invoke=(action='complete')=>handler({agent:{id:'s'},name:'update_goal',arguments:{action}},()=>true);
 assert.equal((await invoke()).isError,true);
 for(const action of ['pause','blocked','resume'])assert.equal(await invoke(action),true);
 snapshot.progress.stages.push(stage('1'));
 assert.equal(await invoke(),true);
 snapshot.runningSubagents=1;
 assert.equal((await invoke()).isError,true);
 snapshot.runningSubagents=0;
 snapshot.progress.stages[1].evidence=[];
 assert.equal((await invoke()).isError,true);
 snapshot.progress.stages[1]=stage('1');
 snapshot.progress.basis='historical';
 assert.equal((await invoke()).isError,true);
 objective='ordinary goal';
 assert.equal(await invoke(),true);
});

test('review notice accompanies a settlement only once in an eligible lead step',async()=>{
 const {registerHandoffReview}=await import('../index.js');
 let handler,goal={phase:'active'},saved=true;
 registerHandoffReview({on:(name,fn)=>{assert.equal(name,'agent/pre-step');handler=fn;},goals:{get:()=>goal}},{hasSavedPlan:async()=>saved});
 const messages=[{source:{kind:'subagent-settled'}}];
 const step=(ms=messages,header={},kind='enter')=>handler({agent:{id:'s',session:{header}}},async()=>({kind,messages:ms}));
 const result=await step();
 assert.equal(messages.length,1);assert.equal(result.messages[1].source.kind,'easytask-review');
 assert.equal((await step(result.messages)).messages.length,2);
 assert.equal((await step([...messages,{source:{kind:'user'}}])).messages.length,2);
 assert.equal((await step(messages,{origin:'subagent'})).messages,messages);
 assert.equal((await step(messages,{},'stop')).messages,messages);
 goal.phase='paused';assert.equal((await step()).messages,messages);
 goal.phase='active';saved=false;assert.equal((await step()).messages,messages);
});

test('explain uses only the saved assistant text and original model, with no tools or replay',async()=>{
 const events=[{type:'turn/start',seq:1,time:1},{type:'user/message',seq:2,time:2},{type:'assistant/message',seq:3,time:3},{type:'turn/end',seq:4,time:4}];
 let read=0,calls=0,raw='{"summary":"Итог","remaining":"","decisions":[]}';
 const services={sessionQuery:{listEvents:async()=>events,readEvent:async({seq})=>{
  read++;assert.equal(seq,3);
  return {target:{data:{message:{source:{kind:'model',provider:'original',model:'same',replayState:'private'},role:'assistant',content:[{type:'reasoning',text:'private'},{type:'text',text:'Report'}]}}}};
 }},llm:{prepareCall:async config=>{
  calls++;assert.equal(config.provider,'original');assert.equal(config.model,'same');
  return {config,async *stream(options){
   assert.deepEqual(options.tools,[]);assert.doesNotMatch(JSON.stringify(options),/private/);
   assert.match(options.messages[0].content[0].text,/Report/);
   yield {type:'reasoning-delta',text:'private'};yield {type:'text-delta',text:raw};yield {type:'finish',reason:{kind:'stop'}};
  }};
 }}};
 const panel=createTaskPanel({get:key=>services[key]},{stateDir:await mkdtemp(join(tmpdir(),'explain-'))});
 const run=(id,kind='owner')=>handleRpc(panel,'explain',{sessionId:'root-1',id,provider:'other'},{principal:{kind}});
 assert.equal((await run(4,'agent')).ok,false);assert.equal(read,0);
 assert.equal((await run(7)).ok,false);assert.equal(calls,0);
 assert.equal((await run()).value.summary,'Итог');assert.equal((await run(4)).value.original,'Report');
 raw='{invalid';assert.equal((await run(4)).error.code,'invalid-explanation');
 raw='Готово. Осталось проверить результат.';assert.equal((await run(4)).value.plain,true);
 assert.equal(calls,4);
});

test('saved snapshot reads two isolated plan revisions and a finished external action without a live agent',async()=>{
 const cwd=await mkdtemp(join(tmpdir(),'panel-saved-cwd-'));
 await writeFile(join(cwd,'plan.md'),'original plan');
 await writeFile(join(cwd,'work.md'),'current plan');
 await writeFile(join(cwd,'proof.md'),'done');
 const id='old-root';
 const session={header:{id,cwd,origin:'user'},seq:3};
 const events=[
  {seq:0,type:'turn/start',time:100},
  {seq:1,type:'assistant/message',data:{message:{role:'assistant',content:[{type:'text',text:'Следующее внешнее действие: Оператор возвращает выгрузку.'}]}}},
  {seq:2,type:'turn/end',time:200,data:{reason:{kind:'completed'}}},
 ];
 let live=true,disposed=0,mode;
 const query={observeSession:async(s,options)=>{
  assert.equal(s,id);mode=options.projectionMode;
  return {header:session.header,events,[Symbol.dispose](){disposed++;}};
 }};
 const agent={id,session};
 const registered=[];
 const ctx={agents:{get:()=>live?agent:undefined},tools:{register:tool=>registered.push(tool)},effect:fn=>fn(),get:key=>key==='sessionQuery'?query:undefined};
 const panel=createTaskPanel(ctx,{stateDir:await mkdtemp(join(tmpdir(),'panel-saved-state-'))});
 await panel.registerTools();
 const write=registered.find(tool=>tool.name==='report_task_progress');
 const read=registered.find(tool=>tool.name==='get_task_progress');
 const common={expectedRevision:null,stages:[{id:'s',status:'accepted',title:'Finished',evidence:['proof.md']}]};
 assert.equal(await panel.needsInitialGlobalReport(id),true);
 const global=JSON.parse((await write.execute({...common,title:'Global',scopeSource:'plan.md',planLevel:'global'},{agent})).text);
 const task=JSON.parse((await write.execute({...common,title:'Local',scopeSource:'work.md'},{agent})).text);
 const report=JSON.parse((await read.execute({},{agent})).text);
 assert.equal(report.revision,task.revision);
 assert.equal(report.globalPlan.revision,global.revision);
 assert.equal(await panel.needsInitialGlobalReport(id),false);
 await assert.rejects(()=>write.execute({...common,expectedRevision:task.revision,title:'Global',scopeSource:'plan.md',planLevel:'global'},{agent}),/stale-revision/);
 live=false;
 const snapshot=await panel.snapshot(id);
 assert.equal(snapshot.savedOnly,true); assert.equal(snapshot.runningSubagents,0);
 assert.equal(snapshot.progress.accepted,1); assert.equal(snapshot.globalPlan.accepted,1);
 assert.equal(snapshot.progress.scopeSource,'work.md'); assert.equal(snapshot.globalPlan.scopeSource,'plan.md');
 assert.equal(snapshot.nextExternalAction.reportId,2);
 assert.equal(snapshot.nextExternalAction.text,'Оператор возвращает выгрузку.');
 assert.equal(mode,'none'); assert.equal(disposed,1);
});

test('reminds the leading agent once before work when the global plan report is missing',async()=>{
 const {registerHandoffReview}=await import('../index.js');
 const agent={id:'core',session:{header:{origin:'user'}}};
 let goal={id:'g1',phase:'active',objective:'[EasyTask:global] Work through the plan'};
 let missing=true,calls=0,handler;
 const ctx={goals:{get:()=>goal},on:(name,fn)=>{assert.equal(name,'agent/pre-step');handler=fn;}};
 const panel={needsInitialGlobalReport:async id=>{assert.equal(id,agent.id);calls++;return missing;},hasSavedPlan:async()=>false};
 registerHandoffReview(ctx,panel);
 const make=(kind,text='')=>({source:{kind},content:[{type:'text',text}]});
 const inherited={kind:'enter',messages:[make('goal')]};
 const run=(decision=inherited,opts={})=>handler({agent,step:1,...opts},async()=>decision);
 const question={kind:'enter',messages:[make('user','Что сделано?'),make('subagent-settled')]};
 assert.equal(await run(question),question);
 assert.equal(await run(inherited,{step:2}),inherited);
 assert.equal(await run(inherited,{agent:{id:'child',session:{header:{origin:'subagent'}}}}),inherited);
 assert.equal(await run(inherited,{signal:AbortSignal.abort()}),inherited);
 assert.equal(calls,0);
 const notice=await run();
 assert.equal(inherited.messages.length,1);
 assert.equal(notice.messages.at(-1).source.kind,'easytask-global-start');
 assert.match(notice.messages.at(-1).content[0].text,/planLevel=global, expectedRevision=null/);
 assert.equal(await run(notice),notice);
 assert.equal(await run(),inherited);
 assert.equal(calls,1);

 goal={...goal,id:'g2',activation:'disarmed'};
 assert.equal(await run(),inherited);
 goal={...goal,activation:'armed',phase:'paused'};
 assert.equal(await run(),inherited);
 assert.equal(calls,1);

 goal={...goal,phase:'active'};
 const settlement={kind:'enter',messages:[make('subagent-settled')]};
 const afterAgent=await run(settlement,{step:3});
 assert.equal(afterAgent.messages.at(-1).source.kind,'easytask-global-start');
 goal={...goal,id:'g3'};
 missing=false;
 assert.equal(await run(),inherited);
 missing=true;
 const userWork={kind:'enter',messages:[make('user','Продолжай!')]};
 assert.equal((await run(userWork)).messages.at(-1).source.kind,'easytask-global-start');
});

test('a late read does not inject a reminder into a paused or replaced goal',async()=>{
 const {registerHandoffReview}=await import('../index.js');
 let handler,resolve,goal={id:'g1',phase:'active',objective:'[EasyTask:global] Work through the plan'};
 registerHandoffReview({goals:{get:()=>goal},on:(_,fn)=>{handler=fn;}},
  {needsInitialGlobalReport:()=>new Promise(done=>{resolve=done;})});
 const decision={kind:'enter',messages:[{source:{kind:'goal'}}]};
 const response=handler({agent:{id:'core',session:{header:{origin:'user'}}},step:1},async()=>decision);
 await Promise.resolve();
 goal={...goal,phase:'paused'};
 resolve(true);
 assert.equal(await response,decision);
});
