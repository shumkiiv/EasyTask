import {createHash, randomUUID} from 'node:crypto';
import {mkdir, rename, rm, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {boundedRead} from './progress.js';

export const validStagePercent = value => Number.isInteger(value) && value >= 0 && value <= 99;
const stageSignature = (scope,stage) => createHash('sha256')
  .update(JSON.stringify([scope,stage.id,stage.title,stage.role??null])).digest('base64url');

// Root focus follows the report revision. Delegated focus can survive edits
// to evidence or status while its assigned stages still belong to the same plan.
export function createActivityStore(stateDir) {
  const dir = join(stateDir, 'activity');
  const pathFor = (id, cwd) => join(dir, createHash('sha256').update(JSON.stringify([id, cwd])).digest('hex') + '.json');
  return {
    async read(id, cwd, turn, progress,delegated=false) {
      const empty = {stageIds: [], stageEstimates: {}, marked:false};
      if (!Number.isSafeInteger(turn) || !progress?.revision) return empty;
      try {
        const record = JSON.parse(await boundedRead(pathFor(id, cwd), 12288));
        if (record?.turn !== turn || !Array.isArray(record.stageIds)) return empty;
        const sameRevision = record.revision === progress.revision;
        const assignments = delegated && Array.isArray(record.assignments) ? record.assignments : null;
        if (!sameRevision && !assignments) return empty;
        const stageIds = progress.stages.filter(stage => record.stageIds.includes(stage.id) && (sameRevision ||
          assignments.includes(stageSignature(progress.scopeSource,stage)))).map(stage => stage.id);
        const stageEstimates = Object.fromEntries(stageIds.flatMap(id => validStagePercent(record.stageEstimates?.[id]) ? [[id, record.stageEstimates[id]]] : []));
        return {stageIds, stageEstimates, marked:true};
      } catch {
        return empty;
      }
    },
    async save(id, cwd, turn, revision, stageIds, stageEstimates, delegatedReport) {
      await mkdir(dir, {recursive:true, mode:0o700});
      const path = pathFor(id, cwd);
      const temp = path + '.' + randomUUID() + '.tmp';
      try {
        const assignments = delegatedReport?.stages.filter(stage=>stageIds.includes(stage.id))
          .map(stage=>stageSignature(delegatedReport.scopeSource,stage));
        await writeFile(temp, JSON.stringify({turn, revision, stageIds, stageEstimates, assignments}), {flag:'wx', mode:0o600});
        await rename(temp, path);
      } finally {
        await rm(temp, {force:true});
      }
    },
  };
}
