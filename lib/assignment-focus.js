// Read-only display hints. These never become stage marks, estimates or acceptance.
const delegation=/^(?:chain_(?:plan|implement|test|review|check)|spawn_agent|subagent)$/u;
function assignment(event){
  if(event?.type!=='tool/call'||!delegation.test(event.data?.name))return undefined;
  try{
    const args=typeof event.data.arguments==='string'?JSON.parse(event.data.arguments):event.data.arguments;
    const prompt=String(args.prompt??args.message??'').trimStart().slice(0,320);
    const explicit=/^\[stages?:([a-zA-Z0-9_., -]+)\]/iu.exec(prompt);
    const task=/^(?:задача|task)\s*№?\s*(\d{1,6})(?=[\s:(.,]|$)/iu.exec(prompt)?.[1];
    if(explicit)return {ids:explicit[1].split(',').map(s=>s.trim())};
    if(!task)return null;
    // Accept only an explicit outline reference in the assignment heading.
    const header=prompt.split(/[\n;—]/u)[0];
    const numbers=/(?:^|[\s(,])(?:этапы?|stages?)\s+(\d+(?:\s*\/\s*\d+)*)(?=[\s),.:]|$)/iu.exec(header);
    return {task,parents:numbers?.[1].split(/\s*\/\s*/u)??[]};
  }catch{return null;}
}

export function assignmentFocus(ctx,readTiming){
  const cache=new WeakMap();
  return async function read(agent,turn,report){
    if(!agent||agent.status!=='running'||!Number.isSafeInteger(turn)||report.basis!=='current'||!report.available)return null;
    const session=agent.session;
    const query=ctx.get?.('sessionQuery');
    if(!query?.listEvents||!query?.readEvent)return null;
    try{
      let state=cache.get(session);
      if(!state||state.turn!==turn){
        state={turn,seen:turn,hint:null};
        cache.set(session,state);
      }
      if(state.at!==session.seq||state.at===undefined){
        const at=session.seq;
        const events=readTiming.turnEvents?.(session)??await query.listEvents(agent.id);
        const pending=events.filter(e=>e.seq>state.seen&&(e.type==='tool/call'||e.type==='user/message'));
        let hint=state.hint;
        // A single bounded catch-up after reload, then only newly appended events.
        let found=false;
        for(let i=pending.length-1,windows=0;i>=0&&windows<20;windows++){
          const seq=pending[i].seq;
          const part=await query.readEvent({sessionId:agent.id,seq,before:Math.min(50,seq-pending[0].seq),after:0});
          const records=part.events??[part.target];
          for(let j=records.length-1;j>=0;j--){
            const e=records[j];
            if(!e||e.seq<=state.seen)continue;
            if(e.type==='user/message'&&['user','goal'].includes(e.data?.source?.kind)){hint=null;found=true;break;}
            const parsed=assignment(e);
            if(parsed!==undefined){hint=parsed;found=true;break;}
          }
          if(found)break;
          const first=records[0]?.seq??seq;
          do{i--;}while(i>=0&&pending[i].seq>=first);
          if(i>=0&&windows===19)hint=null;
        }
        if(cache.get(session)!==state||ctx.agents.turnBoundaryOf(session)?.openTurnStartSeq!==turn)return null;
        state={turn,hint,at,seen:pending.at(-1)?.seq??state.seen};
        cache.set(session,state);
      }
      const hint=state.hint;
      if(!hint||agent.status!=='running')return null;
      const stages=report.stages;
      let ids=hint.ids;
      if(!ids){
        const tasks=stages.filter(s=>/^(?:задача|task)\s*№?\s*(\d+)(?=[\s:.]|$)/iu.exec(s.title)?.[1]===hint.task);
        if(tasks.length>1)return null;
        if(tasks.length)ids=[tasks[0].id];
        else ids=hint.parents.every(id=>stages.some(s=>s.id===id&&/^(?:этап|stage)\s+(\d+)(?=[\s.:]|$)/iu.exec(s.title)?.[1]===id))?hint.parents:[];
      }
      if(!ids.length||ids.some(id=>!stages.some(s=>s.id===id)))return null;
      return {ids:[...new Set(ids)],...(hint.task?{task:hint.task}:{})};
    }catch{return null;}
  };
}
