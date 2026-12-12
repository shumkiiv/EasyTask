# Budget adapter contract

Configure the host plugin with `adapters: [{id, service, label}]`. The panel uses a single adapter automatically. When the host registers multiple adapters, set `budgetAdapterId` in the host configuration to identify the one the panel should use. Display settings do not select an adapter. `label` may be a string or `{ru, en}`. The named context service provides the methods below. Core does not import a controller, launch a process, or invent an allowance.

`snapshot(sessionId)` returns an allowlisted budget view: availability, revision, remainingSeconds, budgetSeconds, cyclesUsed, maxCycles, paused, phase, epoch, roundRemainingSeconds, action permissions and localized labels/confirmations. Unknown values stay unknown.

Optional methods:

- `reset({sessionId, requestId, revision, confirmed})`
- `adjust({sessionId, requestId, revision, confirmed, limits: {budgetSeconds, maxCycles}})`
- `defer({sessionId, requestId, revision, confirmed, additions: {seconds, cycles}, resumeAfter})`
- `cancelDeferred({sessionId, requestId, revision, confirmed, pendingId})`

Immediate actions return `{applied: boolean, duplicate: boolean}`. `defer` returns `{queued: boolean, duplicate: boolean}`; `cancelDeferred` returns `{cancelled: boolean, duplicate: boolean}`. Both fields are required for each result. Acknowledging a queue does not mean the budget was already changed. Owner confirmation, root-session identity, selected adapter and basic argument validation are enforced by the core; the adapter remains responsible for authorization, its authoritative controller, locking and idempotency.

If an adapter throws after invocation, the default outcome is unknown: the RPC response tells the client to preserve the original request identity. Set `definitive: true` on an adapter error only when it is proven that this request made no change. Never mark a post-commit or uncertain timeout error definitive.

Deferred support must be advertised explicitly (`canDefer`, `actions.defer`). Expose pending state through `deferred`, including `pendingId`, `status`, additions, resumeAfter and a user-facing message. Cancellation permission uses `canCancelDeferred`. Resume support must be advertised separately (`canResumeAfter`). No UI rendering or snapshot read constitutes owner authorization.

Persist a confirmed deferred request before acknowledging it. Bind it to the same task and accounting epoch. Reconcile an unknown write outcome from the controller receipt before retrying. Do not silently apply to a new task, overwrite a later owner decision, reset history, or resume a goal after host restart. Check working children, jobs and accounting transitions at application time. A paused goal is not proof that its current worker has stopped.

`taskProgress` from a legacy adapter is an optional read-only fallback while the portable report is absent. It must retain its evidence and historical/current distinction. New reports use the portable tools.

Routes use the native authenticated owner RPC transport:

`POST /api/task-panel-v1/{snapshot,settings,budget}`

Envelope: `{type:"client-request",rpcId,method:"task-panel-v1/<endpoint>",payload:{...}}`. Settings writes use expectedRevision. Budget writes use UUID requestId, confirmed:true, opaque revision and adapterId. Do not expose these routes through an unauthenticated proxy.
