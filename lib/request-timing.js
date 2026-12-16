// Display-only wall-clock timing. It never changes a task budget.
export function requestTiming(events, running, now = Date.now(), interrupted = false) {
  const start = events.findLast(event => event.type === 'turn/start');
  if (!start || !Number.isFinite(start.time) || start.time > now) return {elapsedSeconds: null, running: false, state: 'unknown'};
  const end = events.findLast(event => event.type === 'turn/end' && event.seq > start.seq);
  if (interrupted || (!end && !running)) return {elapsedSeconds: null, running: false, state: 'interrupted'};
  const stop = end?.time ?? now;
  if (!Number.isFinite(stop) || stop < start.time) return {elapsedSeconds: null, running: false, state: 'unknown'};
  return {elapsedSeconds: (stop - start.time) / 1000, running: !end && running, state: end ? 'finished' : 'running'};
}

export function timingReader(ctx) {
  const cache = new WeakMap();
  const read = async sessionId => {
    const agent = ctx.agents?.get(sessionId), session = agent?.session ?? ctx.get?.('sessions')?.get(sessionId), query = ctx.get?.('sessionQuery');
    if (!session || !query) return {elapsedSeconds: null, running: false, state: 'unknown'};
    try {
      let saved = cache.get(session);
      if (!saved || saved.seq !== session.seq) {
        const events = await query.listEvents(sessionId), start = events.findLast(event => event.type === 'turn/start');
        const end = events.findLast(event => event.type === 'turn/end' && event.seq > (start?.seq ?? Infinity));
        const reason = end ? (await query.readEvent({sessionId, seq: end.seq})).target.data.reason?.kind : null;
        saved = {first:events.find(e=>e.type==="turn/start")?.time,seq: session.seq, turnEvents:start&&!end?events.filter(e=>e.seq>start.seq-2048&&(e.type==='tool/call'||e.type==='user/message'||e.type==='goal/change')).map(({seq,type})=>({seq,type})):[], events: events.filter(event => event === start || event === end), interrupted: ['interrupted', 'forked'].includes(reason)};
        cache.set(session, saved);
      }
      const timing = requestTiming(saved.events, agent?.status === 'running', Date.now(), saved.interrupted);
      const start = saved.events.find(event => event.type === 'turn/start');
      return timing.running ? {...timing, startedAt: start.time, turnStartSeq: start.seq} : timing;
    } catch { return {elapsedSeconds: null, running: false, state: 'unknown'}; }
  };
  // Wall time across requests, independent of the budget and the lead's last turn.
  const backgroundEnds = new WeakMap();
  read.taskSeconds=(session,busy,lastWork)=>{
    const saved=cache.get(session),now=Date.now();
    if(!saved||!Number.isFinite(saved.first)||saved.first>now)return null;
    if(lastWork)backgroundEnds.set(session,now);
    const stop=busy?now:Math.max(saved.events.find(e=>e.type==='turn/end')?.time??0,backgroundEnds.get(session)??0);
    return stop>=saved.first&&stop<=now?(stop-saved.first)/1000:null;
  };
  read.turnEvents=session=>cache.get(session)?.turnEvents;
  return read;
}
