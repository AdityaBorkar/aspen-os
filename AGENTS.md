# Aspen OS Agent Guide

`.agents/skills/coding-conventions/SKILL.md` is the detailed convention reference; `docs/adr/` holds domain decisions. `apps/www/` is the generated Fumadocs site, not a spec. `.draft/` is scratch notes, not current. No root `README.md`, no `examples/`, no `.github/` CI.

New module: read `.agents/skills/write-module/SKILL.md` first (mirrors `packages/dms/src/` shape). Docs changes: `.agents/skills/write-docs/SKILL.md`.

## Commands (repo root unless noted)

- `bun install` (never `npm install`). `bunfig.toml` sets `ignore-scripts = true`, so `apps/www` postinstall (`fumadocs-mdx`) never runs — if `apps/www/.source/` is missing, run `bunx fumadocs-mdx` there. Lockfile is text `bun.lock`.
- Gate: `bun run verify` runs `check:format`, `check:lint`, `check:types`, `build` in parallel (`scripts/verify.ts`). Root scripts: `check:format` is `bun fmt` (config in `bunfig.toml` `[fmt]`, ignores `**/*.mdx`); `check:lint` is mutating `oxlint --fix`; `check:types` is `tsrs -b` (not `tsc -b`).
- Package-level scripts are the same (`bun fmt` / `oxlint --fix` / `tsrs --build`). Only `apps/www` uses `oxlint --fix . ; oxfmt .` in `check:lint`. Focused: `cd packages/<name> && bun run check:lint` / `bun run check:types`; cross-package: `nx run-many -t <target>`.
- Build: `bun run ../../scripts/build.ts` from a package dir. It deletes/recreates `.output/` and rewrites `package.json` exports/bin to `.output/` paths **in place** (`git status` shows modified `package.json`); `bun run build --dev` rewrites exports back to `./src/*` without emitting. Never commit `.output/`.
- Raw-source `announcement`/`compliance` export `./src/index.ts` directly (no `build` script) — rebuild build-step deps (esp. `platform`) before typechecking them after a clean checkout. Stubs `crm`, `fleet`, `reports` are name-only `package.json` — do not infer an API.
- `bun run clean` deletes `node_modules`, `.nx`, `.output`, `.source`, `.local`, `.tanstack`, `.cloudflare`, `.nitro`, and `bun.lock` — only use it when you intend to drop the lockfile.
- Docs commands run from `apps/www/` and always start with `gen:ref` (`gen:ref:check` detects drift): `dev` (Vite port 3005), `check:types` (+ `fumadocs-mdx`), `build` (+ `gen:cf-types`), `deploy` (`wrangler deploy`). `apps/console/` is the TanStack Start app (`dev` port 3000).
- Better-auth schema is generated, never hand-edited: from `packages/platform`, `bun run gen:auth-schema`.
- No test scripts exist anywhere — do not invent a test command; verify with `check:lint` + `check:types` + `build`. No checked-in compose file — platform runs need an externally provided PostgreSQL.
- `foundation` depends on a sibling checkout via `file:../../../@adistack-query/package` (outside this repo); keep `../@adistack-query` beside the repo or `bun install` breaks. Root `allowImportingTsExtensions` exists for its raw `.ts` imports.

## Architecture

- Bun/TypeScript ESM monorepo (`packages/*`, `apps/*`). `packages/platform` is the kernel: import via `@aspen-os/platform/server`, `@aspen-os/platform/client`, `@aspen-os/platform/server/db-schemas` — never bare `@aspen-os/platform`. Domain modules in `packages/*` are passed as an array to the platform.
- Server lifecycle: `TenantPlatform.create(config, modules)` (validates `$dependencies`, calls `$initialize(units)`, returns proxy) → `$prepareInfra()` (schemas/ACL/events merged, `pushSchema()`, then `$prepareRuntime()` per module) → `run(tenantId, fn)` → `$cleanup()` (must unregister every schedule/subscription). Client class `Platform` (zero-tenant `run(fn)`) exists only in `@aspen-os/platform/client`.
- `run(tenantId, fn)` is the only server signature — no zero-arg overload. `"$global"` routes to the control-plane DB; anything else resolves the per-tenant pool (physical isolation, `TenantResolver`). Nine server units: `audit auth comms db kvStore logs pubsub rpc storage`.
- A normal module has `src/module.ts` (`static create`, `readonly $name` kebab-case, `$dependencies`, `$initialize`, `$prepareInfra`/`$prepareRuntime`/`$cleanup`), `auth.ts` (`defineAcl`), `pubsub.ts` (events + `EventMap`), `types.ts`, `db-schemas/`, `schemas/`, `workflows/` (one action per file under `workflows/<entity>/<verb>.ts`, composed via `workflows/index.ts` router). No cross-package barrels; each package maps `#/*` to its own `./src/*` (except `products`, which has no `#/*` mapping; root has no `paths` — never use another package's `#/`).
- DB: Drizzle `pushSchema()` during preparation, never migration files. Domain IDs are `uuidv7().primaryKey()`; timestamps `timestamp({ withTimezone: true })`; TS keys equal snake_case column names (`owner_id: text().notNull()`, never a name string inside the builder). No explicit FKs/`relations()` on domain tables. camelCase at Zod/event boundaries, snake_case at DB writes (`?? null`) — see `.agents/skills/coding-conventions/SKILL.md` §3.
- Validation is Zod (`Create/Update<Ent>Schema` + `z.infer`); Zod is the single validation library for domain schemas, oRPC and docs. Workflows: `Workflow.name().input().handler()` + `ctx.step.run()` (durable); RPC `health.check` + `getUnsubscribedProducedTopics()` is liveness (pg-boss starts lazily, `publish()` auto-creates queues, unsubscribed topics warn).
- Single-owner surfaces — do not recreate: `@aspen-os/dms` (files), platform `comms` unit (notifications/inbox + `comms.message-sweeper` outbox cron; never a `comms.deliver` topic), `@aspen-os/notes` (notes), `@aspen-os/announcement` (`$name = "announcement"`, `$dependencies = ["hrCore"]`, publishes `announcement.published`; comms delivers), `@aspen-os/calendar` (sole reminder surface incl. task reminders via task bridge; never a second `task_reminder`).

## Hooks and lint

- `.oxlintrc.json`: `correctness`/`perf`/`suspicious` are errors, `pedantic` off, `style` warn; `typeAware: true`. Enforced: `TODO`/`FIXME` comments, import cycles, non-kebab-case filenames (except `**/$*.ts(x)` route files). `.agents/**`, `tools/**` ignored.
- Pre-commit is lefthook (not husky/lint-staged): `bun fmt --staged` plus `bun check:lint -- {files}` on staged js/ts. Commit-msg hook is `bun scripts/commitlint.ts --edit {1}` (custom zero-dep script, not `commitlint`). Allowed types: `chore docs feat fix refactor release revert test`; header `≤100` chars as `<type>[(scope)][!]: <subject>`, lower-case subject, no trailing period.
