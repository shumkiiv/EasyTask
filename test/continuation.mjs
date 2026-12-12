import assert from 'node:assert/strict';
import test from 'node:test';
import {registerContinuationCheck} from '../lib/continuation.js';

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
