import {createHash, randomUUID} from 'node:crypto';
import {mkdir, rename, rm, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {boundedRead} from './progress.js';

export const validStagePercent = value => Number.isInteger(value) && value >= 0 && value <= 99;

// Activity belongs to one open turn and one revision of its stage list.
export function createActivityStore(stateDir) {
  const dir = join(stateDir, 'activity');
  const pathFor = (id, cwd) => join(dir, createHash('sha256').update(JSON.stringify([id, cwd])).digest('hex') + '.json');
  return {
    async read(id, cwd, turn, progress) {
      const empty = {stageIds: [], stageEstimates: {}, marked:false};
      if (!Number.isSafeInteger(turn) || !progress?.revision) return empty;
      try {
        const record = JSON.parse(await boundedRead(pathFor(id, cwd), 8192));
        if (record?.turn !== turn || record.revision !== progress.revision || !Array.isArray(record.stageIds)) return empty;
        const stageIds = progress.stages.filter(stage => record.stageIds.includes(stage.id)).map(stage => stage.id);
        const stageEstimates = Object.fromEntries(stageIds.flatMap(id => validStagePercent(record.stageEstimates?.[id]) ? [[id, record.stageEstimates[id]]] : []));
        return {stageIds, stageEstimates, marked:true};
      } catch {
        return empty;
      }
    },
    async save(id, cwd, turn, revision, stageIds, stageEstimates) {
      await mkdir(dir, {recursive:true, mode:0o700});
      const path = pathFor(id, cwd);
      const temp = path + '.' + randomUUID() + '.tmp';
      try {
        await writeFile(temp, JSON.stringify({turn, revision, stageIds, stageEstimates}), {flag:'wx', mode:0o600});
        await rename(temp, path);
      } finally {
        await rm(temp, {force:true});
      }
    },
  };
}
