import test from 'node:test';
import assert from 'node:assert/strict';
import {readWorkReports} from '../lib/reports.js';
import {createTaskPanel, handleRpc} from '../index.js';

function history(count = 2) {
 const events=[];
 const finish=(type,turn,data={})=>events.push({seq:events.length+1,time:1700000000000+events.length*1000,type,data:{turn,...data}});
 for(let turn=1;turn<=count;turn++){
  finish('turn/start',turn);
  finish('user/message',turn,{role:'user',source:{kind:'time-context'},content:[{type:'text',text:'private synthetic time context'}]});
  finish('user/message',turn,{role:'user',source:{kind:turn===2?'goal':'user'},content:[{type:'text',text:'Original request '+turn}]});
  finish('assistant/message',turn,{message:{role:'assistant',content:[{type:'text',text:'intermediate visible note'}]}});
  finish('tool/result',turn,{message:{role:'tool',content:[{type:'text',text:'private tool output'}]}});
  finish('assistant/message',turn,{message:{role:'assistant',content:[
   {type:'thinking',thinking:'private reasoning'}, {type:'text',text:'## Work report '+turn+'\n\n- Checked the result.'}
  ]}});
  finish('turn/end',turn,{reason:{kind:turn===2?'error':'completed'}});
 }
 finish('turn/start',count+1);
 finish('assistant/message',count+1,{message:{role:'assistant',content:[{type:'text',text:'unfinished work'}]}});
 const requests=[];
 return {events,requests,service:{
  listEvents:async()=>events.map(({seq,time,type})=>({seq,time,type,surface:type==='assistant/message'?'shadowed':'current'})),
  readEvent:async p=>{requests.push(p);return {target:events.find(row=>row.seq===p.seq)};},
  filterEvents:async (_id,filters)=>{
   const pattern=filters.find(filter=>filter.kind==='text').text.toLowerCase();
   return events.filter(row=>(row.type==='assistant/message'||row.type==='user/message')&&
     (row.data.message??row.data).content.some(block=>block.text?.toLowerCase().includes(pattern)));
  },
 }};
}

test('work reports show final public text of completed turns, with stable newest-first pagination',async()=>{
 const f=history(14),opts={sessionId:'chat-1'};
 const first=await readWorkReports(f.service,opts);
 assert.equal(first.items.length,12);
 assert.equal(first.items[0].ordinal,14);
 assert.match(first.items[0].text,/Work report 14/);
 assert.equal(first.items[0].duration,6);
 assert.deepEqual(first.items[0].request,{kind:'user',text:'Original request 14',truncated:false});
 assert(first.nextBefore);
 const older=await readWorkReports(f.service,{...opts,before:first.nextBefore});
 assert.deepEqual(older.items.map(row=>[row.ordinal,row.status]),[[2,'error'],[1,'completed']]);
 assert.deepEqual(older.items[0].request,{kind:'goal',text:'Original request 2',truncated:false});
 assert.equal(older.nextBefore,null);
 assert.doesNotMatch(JSON.stringify([first,older]),/private|intermediate|unfinished/);
 assert(f.requests.every(p=>p.sessionId==='chat-1'&&p.before===0&&p.after===0));
});

test('work report search matches only the selected final response and filters by local date bounds supplied by the caller',async()=>{
 const f=history(),params={sessionId:'chat-1'};
 assert.deepEqual((await readWorkReports(f.service,{...params,query:'intermediate'})).items,[]);
 const search=await readWorkReports(f.service,{...params,query:'WORK REPORT 1'});
 assert.deepEqual(search.items.map(row=>row.ordinal),[1]);
 const byRequest=await readWorkReports(f.service,{...params,query:'original request 2'});
 assert.deepEqual(byRequest.items.map(row=>row.ordinal),[2]);
 const contextSearch=await readWorkReports(f.service,{...params,query:'private synthetic time context'});
 assert.deepEqual(contextSearch.items,[]);
 const byTime=await readWorkReports(f.service,{...params,from:search.items[0].time,to:search.items[0].time});
 assert.deepEqual(byTime.items.map(row=>row.ordinal),[1]);
});

test('reports RPC is owner-only and validates pagination and date bounds',async()=>{
 const f=history();
 const panel=createTaskPanel({get:key=>key==='sessionQuery'?f.service:undefined});
 const request={sessionId:'chat-1'};
 assert.equal((await handleRpc(panel,'reports',request,{principal:{kind:'agent'}})).error.code,'forbidden');
 const owner={principal:{kind:'owner'}};
 assert.equal((await handleRpc(panel,'reports',{...request,before:0},owner)).error.code,'invalid-request');
 assert.equal((await handleRpc(panel,'reports',{...request,from:100,to:99},owner)).error.code,'invalid-request');
 assert.equal((await handleRpc(panel,'reports',request,owner)).value.items.length,2);
});

test('long sessions use one disposable observation per report request',async()=>{
 const {reportForExplanation}=await import('../lib/reports.js');
 let count=0,released=0;
 const events=Array.from({length:10000},(_,seq)=>({seq,type:'step/end'}));
 for(const type of ['turn/start','assistant/message','turn/end']) events.push({seq:events.length,type,time:1000,data:{message:{role:'assistant',content:[{type:'text',text:'Good'}],source:{kind:'model',provider:'a',model:'b'}}}});
 const q={observeSession:async(s,opt)=>{assert.equal(opt.projectionMode,'none');count++;return {events,[Symbol.dispose](){released++;}};}};
 assert.equal((await reportForExplanation(q,'s')).body,'Good');
 assert.equal((await readWorkReports(q,{sessionId:'s'})).items[0].text,'Good');
 assert.equal(count,2);assert.equal(released,2);
});

test('external action comes only from the latest completed answer outside examples',async()=>{
 const {latestExternalAction}=await import('../lib/reports.js');
 const events=text=>[
  {seq:0,type:'turn/start'},{seq:1,type:'assistant/message',data:{message:{role:'assistant',content:[{type:'text',text}]}}},
  {seq:2,type:'turn/end',data:{reason:{kind:'completed'}}},
 ];
 assert.equal(latestExternalAction(events('The owner may choose a new option.')),null);
 assert.equal(latestExternalAction(events('~~~md\nВнешнее действие: пример\n~~~')),null);
 assert.equal(latestExternalAction(events('> Внешнее действие: цитата')),null);
 assert.deepEqual(latestExternalAction(events('Внешнее действие: EyeTech повторяет выгрузку.')),{reportId:2,text:'EyeTech повторяет выгрузку.'});
 assert.equal(latestExternalAction([...events('Внешнее действие: старое действие'),{seq:3,type:'turn/start'}]),null);
});
