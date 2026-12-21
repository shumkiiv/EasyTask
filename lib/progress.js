import {createHash} from 'node:crypto';
import {mkdir, open, realpath, rename, stat, unlink} from 'node:fs/promises';
import {constants} from 'node:fs';
import {homedir} from 'node:os';
import {dirname, extname, isAbsolute, join, relative, resolve, sep} from 'node:path';

export const STATUSES = ['accepted', 'verification', 'in_progress', 'partial', 'planned', 'blocked', 'unknown'];
export const STAGE_ROLES = ['lead', 'plan', 'implement', 'test', 'review', 'check'];
const stageFields = ['id', 'title', 'status', 'role', 'note', 'evidence', 'estimatePercent', 'parentStageId'];
const validEstimate = value => Number.isInteger(value) && value >= 0 && value <= 99;
const hash = value => createHash('sha256').update(value).digest('hex');
const validId = value => typeof value === 'string' && /^[A-Za-z0-9_-]{1,128}$/.test(value);
const inside = (path, root) => { const value = relative(root, path); return value && value !== '..' && !value.startsWith(`..${sep}`) && !isAbsolute(value); };
const safeText = (value, max) => typeof value === 'string' && Buffer.byteLength(value, 'utf8') <= max && !/[\u0000-\u0008]/.test(value);
const error = code => Object.assign(new Error(code), {code});
const ownOnly = (value, fields) => value && typeof value === 'object' && !Array.isArray(value) && Object.keys(value).every(key => fields.includes(key));
const revisionPattern = /^(?:[a-f0-9]{64}|r-[a-f0-9]{24})$/;
export const reportRevision = full => `r-${full.slice(0, 24)}`;

export async function boundedRead(path, max) {
  const expected = resolve(path);
  if (await realpath(path) !== expected) throw error('symlink');
  const handle = await open(path, constants.O_RDONLY | constants.O_NOFOLLOW);
  try {
    const initial = await handle.stat({bigint: true});
    if (!initial.isFile() || initial.size > BigInt(max)) throw error('too-large');
    const verify = async () => {
      if (await realpath(path) !== expected) throw error('symlink');
      const current = await stat(path, {bigint: true});
      if (current.dev !== initial.dev || current.ino !== initial.ino || current.size !== initial.size || current.mtimeNs !== initial.mtimeNs || current.ctimeNs !== initial.ctimeNs) throw error('changed-file');
      if (process.platform === 'linux' && await realpath(`/proc/self/fd/${handle.fd}`) !== expected) throw error('symlink');
    };
    await verify(); const buffer = Buffer.alloc(max + 1); let offset = 0;
    while (offset <= max) { const read = await handle.read(buffer, offset, buffer.length - offset, offset); if (!read.bytesRead) break; offset += read.bytesRead; }
    if (offset > max) throw error('too-large'); await verify(); return buffer.subarray(0, offset);
  } finally { await handle.close(); }
}

function inputReport(input, root) {
  if (!ownOnly(input, ['title', 'scopeSource', 'basis', 'expectedRevision', 'stages', 'replaceStages']) || !Object.hasOwn(input, 'expectedRevision') || input.expectedRevision === undefined || !safeText(input.title, 200) || !safeText(input.scopeSource, 500) || !Array.isArray(input.stages) || input.stages.length < 1 || input.stages.length > 64 || !['current', 'historical'].includes(input.basis ?? 'current') || (Object.hasOwn(input, 'replaceStages') && typeof input.replaceStages !== 'boolean')) throw error('invalid-progress');
  if (input.expectedRevision !== null && (typeof input.expectedRevision !== 'string' || !revisionPattern.test(input.expectedRevision))) {
    throw Object.assign(new Error('invalid-revision-format: use the exact revision returned by get_task_progress.'), {code: 'invalid-revision-format'});
  }
  const source = sourcePath(root, input.scopeSource); const seen = new Set();
  const stages = input.stages.map((stage, index) => {
    const path = `stages[${index}]`;
    if (!ownOnly(stage, stageFields)) {
      throw Object.assign(new Error(`invalid-stage: ${path} must be an object with supported fields.`), {code: 'invalid-stage'});
    }
    const invalid = [];
    if (typeof stage.id !== 'string' || !/^[A-Za-z0-9_.-]{1,40}$/.test(stage.id) || seen.has(stage.id)) invalid.push(`${path}.id: use a unique stage ID`);
    if (!safeText(stage.title, 160)) invalid.push(`${path}.title: text up to 160 UTF-8 bytes`);
    if (!STATUSES.includes(stage.status)) invalid.push(`${path}.status: use a supported status`);
    if (Object.hasOwn(stage, 'role') && !STAGE_ROLES.includes(stage.role)) invalid.push(`${path}.role: use a supported role or omit it`);
    if (!safeText(stage.note ?? '', 800)) invalid.push(`${path}.note: text up to 800 UTF-8 bytes`);
    if (!Array.isArray(stage.evidence) || stage.evidence.length > 3) invalid.push(`${path}.evidence: provide an array of up to three paths, or [] if none`);
    if (Object.hasOwn(stage, 'estimatePercent') && stage.estimatePercent !== null && !validEstimate(stage.estimatePercent)) invalid.push(`${path}.estimatePercent: use a whole number from 0 to 99, or null to clear it`);
    if (invalid.length) throw Object.assign(new Error(`invalid-stage: ${invalid.join('. ')}.`), {code: 'invalid-stage'});
    seen.add(stage.id); return {...stage, note: stage.note ?? '', evidence: stage.evidence.map((file, i) => sourcePath(root, file, path + '.evidence[' + i + ']'))};
  });
  validateParents(stages);
  if (new Set([source, ...stages.flatMap(stage => stage.evidence)]).size > 16) throw error('too-many-sources');
  return {title: input.title, basis: input.basis ?? 'current', scopeSource: source, stages};
}
function validateParents(stages) {
  const byId = new Map(stages.map(stage => [stage.id,stage]));
  for (const [index,stage] of stages.entries()) {
    if (!Object.hasOwn(stage,'parentStageId') || stage.parentStageId === null) continue;
    const parent = byId.get(stage.parentStageId);
    if (!parent || parent === stage || parent.parentStageId != null) {
      throw Object.assign(new Error('invalid-stage: stages[' + index + '].parentStageId must reference a top-level ID in this report.'), {code:'invalid-stage'});
    }
  }
}
function sourcePath(root, value, field = 'scopeSource') {
  const invalid = () => Object.assign(new Error('invalid-scope: ' + field +
    ' — нужен относительный путь к файлу проекта (.md, .txt, .json, .log), до 500 байт, например docs/plan.md. Без URL и номеров строк. Проверьте путь, подтверждение владельца для исправления пути не требуется.'), {code: 'invalid-scope'});
  if (!safeText(value, 500) || isAbsolute(value)) throw invalid();
  const path = resolve(root, value);
  if (!inside(path, root) || !['.md', '.txt', '.json', '.log'].includes(extname(path))) throw invalid();
  return relative(root, path);
}
async function proof(root, path) { const data = await boundedRead(resolve(root, path), 1048576); return {path, sha256: hash(data), bytes: data.length}; }
async function proofSet(root, paths) { const cache = new Map(); let bytes = 0; for (const path of paths) { if (!cache.has(path)) { const value = await proof(root, path); bytes += value.bytes; if (bytes > 4194304) throw error('too-large'); cache.set(path, value); } } return cache; }
async function enriched(report, root) { const paths = [report.scopeSource, ...report.stages.flatMap(stage => stage.evidence)]; const cache = await proofSet(root, paths); return {...report, scopeSource: cache.get(report.scopeSource), stages: report.stages.map(stage => ({...stage, evidence: stage.evidence.map(path => cache.get(path))}))}; }
function revision(value) { return hash(JSON.stringify(value)); }

export function stateDirectory(config = {}) { const base = config.stateDir ?? join(process.env.DSH_HOME || join(homedir(), '.dsh'), 'task-panel'); if (!isAbsolute(base)) throw error('invalid-state-dir'); return resolve(base); }
export function createProgressStore(config = {}) {
  const stateDir = stateDirectory(config), locks = new Map();
  const pathFor = (taskId, cwd) => join(stateDir, 'progress', hash(`${taskId}\0${cwd}`).slice(0, 48) + '.json');
  async function withLock(key, fn) { const prior = locks.get(key) ?? Promise.resolve(); let release; const current = new Promise(resolve => { release = resolve; }); locks.set(key, current); await prior; try { return await fn(); } finally { release(); if (locks.get(key) === current) locks.delete(key); } }
  async function readRaw(taskId, cwd) { const path = pathFor(taskId, cwd); try { const value = JSON.parse((await boundedRead(path, 262144)).toString('utf8')); return {path, value, revision: revision(value)}; } catch (cause) { if (cause.code === 'ENOENT') return {path, value: null, revision: null}; throw cause; } }
  return {
    stateDir,
    async report({taskId, cwd, input}) {
      if (!validId(taskId) || typeof cwd !== 'string') throw error('invalid-task'); const root = await realpath(cwd), key = `${taskId}\0${root}`;
      return withLock(key, async () => {
        const reportPath = pathFor(taskId, root); await mkdir(dirname(reportPath), {recursive: true, mode: 0o700}); let lock;
        try { lock = await open(`${reportPath}.lock`, 'wx', 0o600); } catch (cause) { if (cause.code === 'EEXIST') throw error('progress-busy'); throw cause; }
        try {
        const parsed = inputReport(input, root);
        const old = await readRaw(taskId, root), expected = input.expectedRevision;
        if (!old.value && expected !== null) throw error('stale-revision');
        if (old.value && expected === null) throw error('already-exists');
        if (old.value && expected !== old.revision && expected !== reportRevision(old.revision)) throw error('stale-revision');
        if (input.replaceStages !== true && old.value?.scopeSource?.path === parsed.scopeSource && Array.isArray(old.value.stages)) {
          const submitted = new Set(parsed.stages.map(stage => stage.id));
          if (old.value.stages.some(stage => !submitted.has(stage.id))) {
            throw Object.assign(new Error('incomplete-stage-report: include every saved stage or use mark_task_stage to update the current focus. Use replaceStages only for an agreed change to the stage list.'), {code:'incomplete-stage-report'});
          }
        }
        if (old.value?.scopeSource?.path === parsed.scopeSource && Array.isArray(old.value.stages)) {
          const prior = new Map(old.value.stages.map(stage=>[stage.id,stage]));
          const present = new Set(parsed.stages.map(stage=>stage.id));
          for (const stage of parsed.stages) {
            const previous = prior.get(stage.id);
            if (!Object.hasOwn(stage,'parentStageId') && previous?.title === stage.title &&
                previous.parentStageId != null && present.has(previous.parentStageId)) stage.parentStageId = previous.parentStageId;
          }
          validateParents(parsed.stages);
        }
        const enrichedReport = await enriched(parsed, root);
        if (old.value?.scopeSource?.path === enrichedReport.scopeSource.path && old.value.scopeSource.sha256 === enrichedReport.scopeSource.sha256 && Array.isArray(old.value.stages)) {
          const previousById = new Map(old.value.stages.map(stage => [stage.id, stage]));
          for (const stage of enrichedReport.stages) {
            const previous = previousById.get(stage.id);
            if (!Object.hasOwn(stage, 'estimatePercent') && validEstimate(previous?.estimatePercent) && stage.status === previous.status
                && stage.title === previous.title && stage.note === previous.note && JSON.stringify(stage.evidence) === JSON.stringify(previous.evidence)) {
              stage.estimatePercent = previous.estimatePercent;
            }
          }
        }
        const value = {schemaVersion: 1, taskId, cwd: root, updatedAt: new Date().toISOString(), ...enrichedReport};
        const serialized = JSON.stringify(value); if (Buffer.byteLength(serialized, 'utf8') > 262144) throw error('too-large');
        const path = old.path;
        const temp = `${path}.${process.pid}.${Date.now()}.tmp`; const handle = await open(temp, 'wx', 0o600); try { await handle.writeFile(serialized); await handle.sync(); } finally { await handle.close(); } await rename(temp, path);
        return {revision: revision(value), updatedAt: value.updatedAt};
        } finally { try { await lock.close(); } finally { await unlink(`${reportPath}.lock`).catch(() => {}); } }
      });
    },
    async read({taskId, cwd}) {
      try {
        if (!validId(taskId) || typeof cwd !== 'string') throw error('invalid-task'); const root = await realpath(cwd), found = await readRaw(taskId, root), value = found.value;
        if (!value) return {available: false, reason: 'not-recorded'};
        if (!ownOnly(value, ['schemaVersion', 'taskId', 'cwd', 'updatedAt', 'title', 'basis', 'scopeSource', 'stages']) || value.schemaVersion !== 1 || value.taskId !== taskId || value.cwd !== root || typeof value.updatedAt !== 'string' || !Number.isFinite(Date.parse(value.updatedAt)) || new Date(value.updatedAt).toISOString() !== value.updatedAt || !value.scopeSource || !ownOnly(value.scopeSource, ['path', 'sha256', 'bytes']) || !safeText(value.scopeSource.path, 500) || !/^[a-f0-9]{64}$/.test(value.scopeSource.sha256) || !Number.isSafeInteger(value.scopeSource.bytes) || value.scopeSource.bytes < 0 || !Array.isArray(value.stages)) throw error('invalid-progress');
        const storedInput = {title: value.title, basis: value.basis, expectedRevision: null, scopeSource: value.scopeSource.path, stages: value.stages.map(stage => { if (!ownOnly(stage, stageFields) || !Array.isArray(stage.evidence) || stage.evidence.some(item => !ownOnly(item, ['path', 'sha256', 'bytes']) || !safeText(item.path, 500) || !/^[a-f0-9]{64}$/.test(item.sha256) || !Number.isSafeInteger(item.bytes) || item.bytes < 0)) throw error('invalid-progress'); return {...stage, evidence: stage.evidence.map(item => item.path)}; })};
        const report = inputReport(storedInput, root); const refs = [report.scopeSource, ...report.stages.flatMap(stage => stage.evidence)]; if (new Set(refs).size > 16) throw error('too-many-sources');
        const checked = new Map(); let bytes = 0; for (const path of refs) { if (!checked.has(path)) { const stored = path === value.scopeSource.path ? value.scopeSource : value.stages.flatMap(stage => stage.evidence).find(item => item.path === path); try { const got = await proof(root, path); bytes += got.bytes; if (bytes > 4194304) throw error('too-large'); checked.set(path, got.sha256 === stored.sha256); } catch (cause) { if (cause.code === 'too-large') throw cause; checked.set(path, false); } } }
        const scopeOK = checked.get(value.scopeSource.path) === true;
        const changes = (source,kind) => ({path:source.path, savedHash:source.sha256.slice(0,12),kind});
        const stages = value.stages.map(stage => { const evidenceChanged = stage.evidence.some(item => checked.get(item.path) !== true); const requiresEvidence = ['accepted', 'verification'].includes(stage.status); const missingRequiredEvidence = requiresEvidence && (stage.evidence.length === 0 || evidenceChanged); const needsReview = !scopeOK || evidenceChanged || missingRequiredEvidence; return {id: stage.id, title: stage.title, status: !scopeOK || missingRequiredEvidence ? 'unknown' : stage.status, reportedStatus: stage.status, ...(Object.hasOwn(stage,'parentStageId') ? {parentStageId:stage.parentStageId} : {}), ...(stage.role ? {role: stage.role} : {}), ...(!needsReview && validEstimate(stage.estimatePercent) ? {estimatePercent: stage.estimatePercent} : {}), note: stage.note, evidence: stage.evidence.map(item => item.path), needsReview,
          ...(needsReview ? {reviewSources: [...(!scopeOK?[changes(value.scopeSource,'plan')]:[]),
            ...stage.evidence.filter(item=>checked.get(item.path)!==true && item.path!==value.scopeSource.path).map(item=>changes(item,'evidence'))]} : {})}; });
        const counts = Object.fromEntries(STATUSES.map(status => [status, stages.filter(stage => stage.status === status).length]));
        return {available: true, taskId, title: value.title, updatedAt: value.updatedAt, basis: value.basis, scopeSource: value.scopeSource.path, revision: found.revision, scopeNeedsReview: !scopeOK, stages, counts, total: stages.length, accepted: counts.accepted, needsReview: value.basis === 'historical' || stages.some(stage => stage.needsReview)};
      } catch (cause) { return {available: false, reason: cause.code === 'ENOENT' ? 'not-recorded' : 'invalid-progress'}; }
    },
  };
}
