const pageSize = 12;

function closedTurns(events) {
  const rows = [];
  let turn = null;
  let ordinal = 0;
  for (const event of events) {
    if (event.type === 'turn/start') {
      turn = {ordinal: ++ordinal, start: event.time, answerSeq: null};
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

function reportText(message) {
  const blocks = message?.role === 'assistant' && Array.isArray(message.content) ? message.content : [];
  const text = blocks
    .filter(block => block?.type === 'text' && typeof block.text === 'string')
    .map(block => block.text.trim()).filter(Boolean).join('\n\n');
  return {text: text.slice(0, 24000), truncated: text.length > 24000};
}

export async function readWorkReports(queryService, {sessionId, before, from, to, query}) {
  if (!queryService?.listEvents || !queryService?.readEvent) {
    throw Object.assign(new Error('Report history unavailable'), {code: 'reports-unavailable'});
  }
  const turns = closedTurns(await queryService.listEvents(sessionId)).filter(row =>
    (before === undefined || row.seq < before) &&
    (from === undefined || row.time >= from) &&
    (to === undefined || row.time <= to)
  );
  let matches = null;
  if (query && turns.length) {
    if (!queryService.filterEvents) {
      throw Object.assign(new Error('Report search unavailable'), {code:'reports-unavailable'});
    }
    const records = await queryService.filterEvents(sessionId, [
      {kind:'type', values:['assistant/message']},
      {kind:'seq', to: turns[0].seq},
      {kind:'text', text:query},
    ]);
    matches = new Set(records.map(record => record.seq));
  }
  const selected = matches ? turns.filter(row => matches.has(row.answerSeq)) : turns;
  const page = selected.slice(0, pageSize);
  const items = await Promise.all(page.map(async row => {
    const [end, answer] = await Promise.all([
      queryService.readEvent({sessionId, seq:row.seq, before:0, after:0}),
      row.answerSeq === null ? null : queryService.readEvent({sessionId, seq:row.answerSeq, before:0, after:0}),
    ]);
    const reason = end.target?.data?.reason?.kind;
    const status = ['completed','error','interrupted','forked'].includes(reason) ? reason : 'unknown';
    const body = reportText(answer?.target?.data?.message);
    return {
      id: row.seq,
      ordinal: row.ordinal,
      time: row.time,
      duration: Number.isFinite(row.start) && row.time >= row.start ? Math.floor((row.time - row.start) / 1000) : null,
      status,
      ...body,
    };
  }));
  return {items, nextBefore: selected.length > pageSize ? page.at(-1).seq : null};
}
