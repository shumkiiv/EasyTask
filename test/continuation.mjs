import assert from 'node:assert/strict';
import test from 'node:test';
import {registerContinuationCheck, isOwnerStop, pauseOnOwnerStop} from '../lib/continuation.js';

function fixture({cwd='/workspace/core',origin='root',focus=['atlas'],signal=new AbortController().signal}={}) {
  const events=new Map(), injected=[];
  const session={header:{cwd,origin}},agent={id:'root-1',session,inject:message=>injected.push(message)};
  const ctx={on:(name,handler)=>events.set(name,handler)};
  registerContinuationCheck(ctx,new Set(['/workspace/core']),async()=>focus);
  const emit=(type,data)=>events.get('session/event')(session,{type,data});
  emit('turn/start',{turn:3});
  const modelFinish=kind=>emit('assistant/message',{turn:3,stream:[{type:'chunk',chunk:{type:'finish',reason:{kind}}}]});
  return {emit,injected,modelFinish,stop:()=>events.get('agent/turn-stopping')({agent,turn:3,signal})};
}

test('one continuation check is injected inside the current turn after an ordinary stop',async()=>{
  const f=fixture();
  f.modelFinish('stop');
  await Promise.all([f.stop(),f.stop()]);
  await f.stop();
  assert.equal(f.injected.length,1);
  assert.equal(f.injected[0].source.kind,'easy-task-continuation');
  assert.match(f.injected[0].content[0].text,/следующий разрешённый шаг/);
});

test('the continuation check respects unavailable focus, other projects and subagents',async()=>{
  for(const options of [{focus:[]},{cwd:'/workspace/other'},{origin:'subagent'},{signal:AbortSignal.abort()}]){
    const f=fixture(options);
    f.modelFinish('stop');
    await f.stop();
    assert.deepEqual(f.injected,[]);
  }
});

test('the continuation check skips token ceilings and turns that asked the owner',async()=>{
  const capped=fixture();
  capped.modelFinish('max-tokens');
  capped.modelFinish('stop');
  await capped.stop();
  assert.deepEqual(capped.injected,[]);
  const waiting=fixture();
  waiting.emit('tool/call',{turn:3,name:'ask_user_question'});
  waiting.modelFinish('stop');
  await waiting.stop();
  assert.deepEqual(waiting.injected,[]);
});

const ownerMessage = text => ({type:'user/message',data:{turn:3,source:{kind:'user'},content:[{type:'text',text}]}});

test('only explicit, standalone owner commands pause the current root goal',()=>{
  for(const text of ['СТОП!', 'Пауза', 'Останови работу и сохрани контрольную точку', 'Поставь цель на паузу.', 'Остановись, пожалуйста', 'Пока ничего не делай', 'Pause the goal'])assert(isOwnerStop(ownerMessage(text)),text);
  for(const text of ['Останови тест', 'Останови сервер', 'Не останавливайся', 'Стоп?', '«Стоп»','Напиши: стоп','Стоп, продолжай', 'Stop the process', 'Покажи кнопку «Стоп»'])assert(!isOwnerStop(ownerMessage(text)),text);
  for(const kind of ['goal','agent-message','easy-task-continuation',undefined]){
    const event=ownerMessage('Стоп');
    event.data.source.kind=kind;
    assert(!isOwnerStop(event));
  }
  const attachment=ownerMessage('Стоп');
  attachment.data.content.push({type:'file'});
  assert(!isOwnerStop(attachment));
});

test('one pause at round 51 without spending another round or changing sessions',()=>{
  const session={id:'core',header:{origin:'root'}}, agent={id:'core',session};
  const goal={id:'goal',revision:5,phase:'active',roundsStarted:51,maxGoalRounds:256};
  const calls=[];
  const goals={get:()=>goal,pause:(a,ref)=>{assert.equal(a,agent);calls.push(ref);goal.phase='paused';}};
  const ctx={agents:{get:()=>agent},get:name=>name==='goals'?goals:null};
  const event=ownerMessage('Останови работу');
  pauseOnOwnerStop(ctx,{...session},event);
  session.header.origin='subagent';
  pauseOnOwnerStop(ctx,session,event);
  session.header.origin='root';
  assert.equal(calls.length,0);
  pauseOnOwnerStop(ctx,session,event);
  pauseOnOwnerStop(ctx,session,event);
  assert.deepEqual(calls,[{id:'goal',revision:5}]);
  assert.equal(goal.phase,'paused');
  assert.equal(goal.roundsStarted,51);
  assert.equal(goal.maxGoalRounds,256);
});

test('failed pause disarms only the unchanged goal',async()=>{
  const session={id:'one',header:{}},agent={session};
  let revision=1,disarmed=0;
  const goals={get:()=>({id:'goal',revision,phase:'active'}),disarm:()=>disarmed++,pause:()=>{throw Error('offline');}};
  const ctx={goals,agents:{get:()=>agent}};
  pauseOnOwnerStop(ctx,session,ownerMessage('Стоп'));
  assert.equal(disarmed,1);
  goals.pause=async()=>{revision++;throw Error('changed');};
  pauseOnOwnerStop(ctx,session,ownerMessage('Стоп'));
  await Promise.resolve();
  assert.equal(disarmed,1);
});

test('explicit stop cancels the in-turn continuation reminder',async()=>{
  const f=fixture();
  f.emit('user/message',ownerMessage('Стоп').data);
  f.modelFinish('stop');
  await f.stop();
  assert.deepEqual(f.injected,[]);
});
