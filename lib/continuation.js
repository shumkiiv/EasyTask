import {randomUUID} from 'node:crypto';

const notice = 'В сводке текущего хода осталась работа. Проверь исходное поручение и результат последней проверки. Если следующий разрешённый шаг известен и его можно выполнить, выполни его сейчас. Заверши ход, если поручение выполнено, достигнута явная граница, действует лимит или есть конкретное препятствие. Сохрани действующие полномочия, ограничения, цель и учёт. Если уже отправил промежуточный отчёт, продолжай с доступного шага.';

// Accept only a standalone command from the owner of the current root chat.
export function isOwnerStop(event) {
  if (event?.type !== 'user/message' || event.data?.source?.kind !== 'user') return false;
  const content = event.data.content;
  const raw = typeof content === 'string' ? content :
    Array.isArray(content) && content.length === 1 && content[0]?.type === 'text' ? content[0].text : null;
  if (typeof raw !== 'string' || raw.length > 300) return false;
  const line = raw.trim().toLowerCase().replace(/ё/g, 'е').replace(/\s+/g,' ')
    .replace(/[!.]+$/, '').replace(/^пожалуйста,? /,'').replace(/,? пожалуйста$/,'')
    .replace(/(?: и |, |\. )(?:сохрани (?:состояние|прогресс|контрольную точку)|жди (?:моей команды|дальнейших указаний))$/,'');
  return /^(?:стоп|пауза|остановись|приостановись|остановись на этом|пока остановись|пока ничего не делай|ничего пока не делай|прекрати работу|(?:останови|приостанови) (?:(?:всю|текущую|дальнейшую) )?(?:работу|цель|задачу|выполнение|автопродолжение)(?: по (?:задаче|плану))?|поставь (?:текущую )?(?:цель|работу|задачу|выполнение) на паузу|поставь на паузу(?: (?:цель|задачу|работу))?|stop|pause|(?:stop|pause) (?:the |this |current )?(?:goal|task|work|working))$/u.test(line);
}

export function pauseOnOwnerStop(ctx, session, event) {
  if (!isOwnerStop(event) || !session?.id || session.header?.origin === 'subagent' || session.header?.parentSession) return;
  try {
    const agent = ctx.agents?.get(session.id);
    if (!agent || agent.session !== session) return;
    const goals = ctx.get?.('goals', false) ?? ctx.goals;
    const goal = goals?.get?.(agent);
    if (goal?.phase !== 'active' || !goal.id || !Number.isSafeInteger(goal.revision)) return;
    const ref = {id:goal.id,revision:goal.revision};
    const fallback = () => {
      try {
        const current = goals.get(agent);
        if (current?.phase === 'active' && current.id === ref.id && current.revision === ref.revision) {
          goals.disarm?.(agent);
          ctx.logger?.warn?.('EasyTask: goal pause unavailable, requested disarm.');
        }
      } catch { /* Do not affect the user message when the host is shutting down. */ }
    };
    if (typeof goals.pause !== 'function') return fallback();
    try { goals.pause(agent,ref)?.catch?.(fallback); } catch { fallback(); }
  } catch { /* A missing goal service must not prevent chat input. */ }
}

export function registerContinuationCheck(ctx, workspaces, workingStageIds) {
  if (!workspaces.size) return;
  const states = new WeakMap();
  const eligible = session => session?.header?.origin !== 'subagent' && workspaces.has(session?.header?.cwd);

  ctx.on('session/event', (session, event) => {
    if (!eligible(session)) return;
    const data = event.data;
    if (event.type === 'turn/start') {
      states.set(session, {turn:data.turn,finish:null,capped:false,asked:false,checked:false});
      return;
    }
    const state = states.get(session);
    if (state && isOwnerStop(event)) { states.delete(session); return; }
     if (!state || data?.turn !== state.turn) return;
    if (event.type === 'turn/end') states.delete(session);
    if (event.type === 'tool/call' && data.name === 'ask_user_question') state.asked = true;
    if (event.type === 'assistant/message' || event.type === 'assistant/attempt') {
      const finish = data.stream?.findLast?.(entry => entry?.type === 'chunk' && entry.chunk?.type === 'finish')?.chunk?.reason?.kind;
      state.finish = finish ?? null;
      if (finish === 'max-tokens') state.capped = true;
    }
  });

  ctx.on('agent/turn-stopping', async ({agent, turn, signal}) => {
    const session = agent.session;
    const state = states.get(session);
    if (!state || state.turn !== turn || state.checked || state.capped || state.asked || state.finish !== 'stop' || signal.aborted) return;
    state.checked = true;
    try {
      const stages = await workingStageIds(agent.id);
      if (stages.length === 0 || signal.aborted || states.get(session) !== state) return;
      // The loop is still running. This adds context to its current step queue and cannot wake an idle turn.
      agent.inject({id:randomUUID(),role:'user',source:{kind:'easy-task-continuation',form:'notice',summary:'EasyTask · проверка перед завершением хода'},content:[{type:'text',text:notice}]});
    } catch {
      ctx.logger?.warn?.('EasyTask could not check for remaining work in the current turn.');
    }
  });
}
