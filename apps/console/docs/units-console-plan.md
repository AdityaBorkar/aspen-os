# Units Console — incremental plan

## Goal

View and manage the 9 platform units (`audit auth comms db kvStore logs pubsub rpc storage`) from `apps/console`.

## Phase 0 — done: empty shell

Stock TanStack Start (`routes/index`, `__root`, `lib/theme`, Tailwind tokens). No platform wiring.

## Phase 1 — now (intermediate, static)

- `src/lib/units.ts`: catalog of 9 units (reads/writes, `static-now` flag).
- `/`: dashboard grid linking to `/units/$unitName`.
- `/units/$unitName`: title, reads/writes, static sample table, "live-next" note.
- `__root`: slim nav bar. No new deps. No live DB.
- shortcut: static mock, upgrade to `createServerFn` + `TenantPlatform.run` when server singleton lands.

## Phase 2 — next (live reads, no writes)

1. `src/aspen/server.ts` singleton: `TenantPlatform.create(config, modules)` + lazy `$prepareInfra()`, cached on `globalThis` for HMR (same path CLI `aspen --config` uses; expects `platform`/`p`/`pm` export).
2. One `createServerFn` per unit read (all inside `platform.run(tenantId)`; `$global` = control-plane, else tenant DB):
   - `audit`: `query(filter)`, `count(filter)`, `reconstructState(entityType, entityId)` — never `write/withTransaction`.
   - `auth` (control-plane only): `rest.user.get({id}|{email})`, `rest.role.list()`, `rest.session.validate({token})` — never create/update/remove/assign.
   - `comms`: `channels.list/get`, `providers.list/get`, `notifications.list/get/getInbox/unreadCount`, `messages.list/get`, `templates.list/get`, `getRegisteredTemplates()` — never notify/retry/create/update.
   - `db`: `controlPlaneDb`, `getTenantDb(id)`, `resolveDatabaseName(id)`, `getSchemas()` — never `provisionTenant/pushSchemas/$prepareInfra`.
   - `kvStore` (`$name="kvStore"`): `get`, `exists` — `increment/decrement/getOrSet` count as writes; never `set/del/clear`.
   - `logs` (`$name="logs"`): `query(filter)`, `getStats(filter)` — no delete API exists.
   - `pubsub`: `getQueueSize(topic)`, `getSchedules()`, `getUnsubscribedProducedTopics()` (+ `health.check`) — never publish/subscribe/schedule/purge.
   - `rpc`: `health.check`, `echo` via `rpc.handle(request, {db, pubsub, tenantId})`.
   - `storage`: `list(prefix)`, `exists`, `getMetadata`, `getSignedGetUrl` — never upload/copy/move/remove/`getSignedPutUrl`.
3. Route loaders call server fns inside `platform.run(tenantId)` (`$global` for control-plane units).
4. `routes/api/rpc.$.tsx`: forward to `platform.rpc.handle()` for oRPC browser client.

## Phase 3 — later (safe writes, gated)

Read-modify-write only with auth + audit: `pubsub.purgeQueue/unschedule`, `kvStore.del/clear`, `storage.remove/archive`, `comms.syncTemplates`. Each behind permission check + confirm dialog + audit log. Never expose: `auth` raw secret rotation, `db` schema push, `storage` key-prefix bypass.

## Phase 4 — future

Tenant switcher (`$global` vs tenant DB), live tails (polling/SSE), charts (log stats, queue depth), search across units.

## Per-unit matrix (v1 static → v2 live fn)

| unit    | v1 static            | v2 live                       |
| ------- | -------------------- | ----------------------------- |
| db      | schemas/tenants mock | `getSchemas`, `resolver.list` |
| auth    | users/roles mock     | session list via auth API     |
| logs    | 3-row mock           | `logs.query/getStats`         |
| pubsub  | topics mock          | `getQueueSize/getSchedules`   |
| storage | files mock           | `storage.list`                |
| kvStore | keys mock            | get/scan                      |
| rpc     | echo/health mock     | `health.check`                |
| audit   | trail mock           | `audit.query`                 |
| comms   | templates mock       | `getRegisteredTemplates`      |

## Risks

- Stale README snippets (`Platform.create(obj)`, `prepare()`); follow `platform.ts` (`TenantPlatform.create(config, [mods])`, `$prepareInfra/$cleanup`, `run(tenantId, fn)`).
- Console `styles.css` tokens differ from `apps/www`; don't copy `fd-*` classes blindly.
- No `src/aspen/server.ts` checked in; single-source it for CLI + console.
