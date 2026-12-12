import {randomUUID} from 'node:crypto';

const notice = 'В сводке текущего хода осталась работа. Проверь исходное поручение и результат последней проверки. Если следующий разрешённый шаг известен и его можно выполнить, выполни его сейчас. Заверши ход, если поручение выполнено, достигнута явная граница, действует лимит или есть конкретное препятствие. Сохрани действующие полномочия, ограничения, цель и учёт. Если уже отправил промежуточный отчёт, продолжай с доступного шага.';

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
