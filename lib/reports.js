const pageSize = 12;

function closedTurns(events) {
  const rows = [];
  let turn = null;
  let ordinal = 0;
  for (const event of events) {
    if (event.type === 'turn/start') {
      turn = {ordinal: ++ordinal, start: event.time, answerSeq: null, requestSeqs: []};
    } else if (turn && event.type === 'user/message') {
      turn.requestSeqs.push(event.seq);
    } else if (turn && event.type === 'assistant/message') {
      turn.answerSeq = event.seq;
    } else if (turn && event.type === 'turn/end') {
      if (Number.isSafeInteger(event.seq) && Number.isFinite(event.time)) {
        rows.push({...turn, seq: event.seq, time: event.time});
      }
      turn = null;
    }
  }
  return rows.reverse();
}

async function withHistory(service,sessionId,read){
  if(!service?.observeSession)return read(service);
  const view=await service.observeSession(sessionId,{projectionMode:'none'});
  try{
    const events=view.events;
    return await read({listEvents:()=>events,readEvent:async({seq})=>({target:events[seq]})});
  }finally{view[Symbol.dispose]();}
}
export async function reportForExplanation(queryService,sessionId,id){
  return withHistory(queryService,sessionId,service=>explanationSource(service,sessionId,id));
}
async function explanationSource(queryService,sessionId,id){
  const turns=closedTurns(await queryService.listEvents(sessionId));
  const row=id==null?turns[0]:turns.find(item=>item.seq===id);
  if(!row?.answerSeq)return null;
  const read=async seq=>(await queryService.readEvent({sessionId,seq,before:0,after:0})).target?.data;
  const answer=(await read(row.answerSeq))?.message;
  const body=messageText(answer,'assistant');
  if(!body.trim()||answer.source?.kind!=='model')return null;
  const {provider,model}=answer.source;
  if(!provider||!model||body.length>24000)return null;
  return {id:row.seq,ordinal:row.ordinal,time:row.time,provider,model,body};
}

function messageText(message, role) {
  const blocks = message?.role === role && Array.isArray(message.content) ? message.content : [];
  return blocks
    .filter(block => block?.type === 'text' && typeof block.text === 'string')
    .map(block => block.text).join('\n\n').trim();
}

function boundedText(text) {
  return {text:text.slice(0,24000),truncated:text.length>24000};
}

export function latestExternalAction(events) {
  let end;
  let answer;
  for(let i=events.length-1;i>=0;i--){
    const event=events[i];
    if(event.type==='turn/end'){
      if(end || event.data?.reason?.kind!=='completed')return null;
      end=event;
    }else if(event.type==='assistant/message'&&end&&!answer){
      answer=event.data?.message;
    }else if(event.type==='turn/start'){
      if(!end||!answer||!Number.isSafeInteger(end.seq))return null;
      let fence=null;
      for(const line of messageText(answer,'assistant').split('\n')){
        const delimiter=/^\s*(`{3,}|~{3,})/.exec(line)?.[1];
        if(delimiter){
          if(!fence)fence=delimiter;
          else if(fence[0]===delimiter[0]&&delimiter.length>=fence.length)fence=null;
          continue;
        }
        if(fence)continue;
        const value=/^[ ]{0,3}(?:[-*]\s+)?(?:\*\*)?(?:Следующее внешнее действие|Внешнее действие|Next external action|External action)(?:\*\*)?:[ 	]*(?:\*\*)?([^\p{C}]{1,260})$/iu.exec(line)?.[1]
          ?.trim().replace(/\*\*$/,'').trim();
        if(value)return {reportId:end.seq,text:value};
      }
      return null;
    }
  }
  return null;
}

export async function readWorkReports(queryService, {sessionId, before, from, to, query}) {
  if(!query&&queryService?.observeSession)return withHistory(queryService,sessionId,service=>readWorkReports(service,{sessionId,before,from,to}));
  if (!queryService?.listEvents || !queryService?.readEvent) {
    throw Object.assign(new Error('Report history unavailable'), {code: 'reports-unavailable'});
  }
  const turns = closedTurns(await queryService.listEvents(sessionId)).filter(row =>
    (before === undefined || row.seq < before) &&
    (from === undefined || row.time >= from) &&
    (to === undefined || row.time <= to)
  );
  const pendingReads = new Map();
  const read = seq => {
    if (seq === null) return null;
    if (!pendingReads.has(seq)) pendingReads.set(seq, queryService.readEvent({sessionId,seq,before:0,after:0}));
    return pendingReads.get(seq);
  };
  const requests = new Map();
  const original = row => {
    if (!requests.has(row.seq)) requests.set(row.seq, Promise.all(row.requestSeqs.map(async seq => {
      const {target} = await read(seq);
      const message = target?.data?.message ?? target?.data;
      const kind = message?.source?.kind;
      return kind==='user'||kind==='goal' ? {seq,kind,text:messageText(message,'user')} : null;
    })).then(messages => {
      const human = messages.filter(message => message?.kind==='user');
      return human.length ? human : messages.filter(message => message?.kind==='goal');
    }));
    return requests.get(row.seq);
  };
  let selected = turns;
  if (query && turns.length) {
    if (!queryService.filterEvents) {
      throw Object.assign(new Error('Report search unavailable'), {code:'reports-unavailable'});
    }
    const records = await queryService.filterEvents(sessionId, [
      {kind:'type', values:['assistant/message','user/message']},
      {kind:'seq', to: turns[0].seq},
      {kind:'text', text:query},
    ]);
    const matches = new Set(records.map(record => record.seq));
    selected = [];
    for (const row of turns) {
      if (matches.has(row.answerSeq) || row.requestSeqs.some(seq => matches.has(seq))
          && (await original(row)).some(message => matches.has(message.seq))) selected.push(row);
      if (selected.length > pageSize) break;
    }
  }
  const page = selected.slice(0, pageSize);
  const items = await Promise.all(page.map(async row => {
    const [end, answer, prompt] = await Promise.all([read(row.seq), read(row.answerSeq), original(row)]);
    const reason = end.target?.data?.reason?.kind;
    const status = ['completed','error','interrupted','forked'].includes(reason) ? reason : 'unknown';
    const body = boundedText(messageText(answer?.target?.data?.message, 'assistant'));
    return {
      id: row.seq,
      ordinal: row.ordinal,
      time: row.time,
      duration: Number.isFinite(row.start) && row.time >= row.start ? Math.floor((row.time - row.start) / 1000) : null,
      status,
      request:prompt.length ? {kind:prompt[0].kind,...boundedText(prompt.map(message=>message.text).filter(Boolean).join('\n\n'))} : null,
      ...body,
    };
  }));
  return {items, nextBefore: selected.length > pageSize ? page.at(-1).seq : null};
}
