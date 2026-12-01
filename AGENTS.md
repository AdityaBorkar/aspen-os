# Aspen OS Agent Guide

## Sources

- `docs/adr/` holds domain decisions; `CONTEXT.md` is ubiquitous language; `CODING_CONVENTIONS.md` is the exhaustive rule reference (this file is the lean pointer). `apps/www/` is the generated Fumadocs site, not a spec.
- New modules: `.agents/skills/write-module/SKILL.md` first; docs changes: `.agents/skills/write-docs/SKILL.md`. After domain work lands, run `.opencode/commands/update-working-docs.md`.
- `.draft/` is scratch notes, not current. `examples/` holds only the inert `examples/recruiter/seaweedfs-s3.json/` dir (no manifest, not built). No root `README.md`, no `.github/` CI.
- `crm`, `fleet`, `reports` are stubs (name-only `package.json`); do not infer an API from them.

## Commands (repo root unless noted)

- Install with `bun install` (never `npm install`). `bunfig.toml`: `ignore-scripts = true`, `minimumReleaseAge = "3d"` (brand-new releases fail until cooldown passes), `exact = true`. Lockfile is text `bun.lock`.
- Verify order: `bun run check:format` (`bun fmt`, mutates; ignores `**/*.mdx`) → `bun run check:lint` (root: read-only `oxlint`) → `bun run check:types` (root: `tsrs -b`) → `bun run build` (`nx run-many -t build --exclude=docs`). Full gate: `bun run verify`.
- Package-level checks differ from root: inside `packages/<name>`, `check:lint` is mutating (`oxlint --fix . ; oxfmt .`) and `check:types` is `tsc -b`. Only build-step packages plus `announcement`/`compliance`/`docs` have these scripts; stubs do not.
- Focused: `cd packages/<name> && bun run check:lint` / `bun run check:types`; cross-package: `nx run-many -t <target>`. `check:types` depends only on `^check:types`, never on `^build`.
- Build: `bun run ../../scripts/build.ts` from a package dir. It deletes/recreates `.output/` and rewrites `package.json` exports/bin to `.output/` paths **in place** (`git status` shows modified `package.json`); `bun run build --dev` rewrites exports back to `./src/*` without emitting. 20 build-step packages; raw-source `announcement`, `compliance` export `./src/index.ts` directly — rebuild build-step deps (esp. `platform`) before typechecking them after a clean checkout. Never commit `.output/`.
- `bun run clean` deletes `node_modules`, `.nx`, `.output`, `.local`, **and `bun.lock`** — only use when you intend to drop the lockfile.
- Docs commands run from `apps/www/` and always start with `gen:ref` (`gen:ref:check` detects drift): `dev` (Vite port 3005), `check:types` (+ `fumadocs-mdx`), `build` (+ `gen:cf-types`), `deploy` (`wrangler deploy`). If `apps/www/.source/` is missing, run `bunx fumadocs-mdx` (install scripts are disabled).
- Better-auth schema is generated, never hand-edited: from `packages/platform`, `bun run gen:auth-schema`.
- No package test scripts exist. No checked-in compose file — platform runs need an externally provided PostgreSQL.
- `foundation` depends on a sibling checkout via `file:../../../@adistack-query/package` (outside this repo); keep `../@adistack-query` beside the repo or `bun install` breaks. Root `allowImportingTsExtensions` exists for its raw `.ts` imports. `kernels/` and `external/` workspace dirs are empty.

## Architecture

- Bun/TypeScript ESM monorepo (`packages/*`, `apps/*`). `packages/platform` is the kernel: import via `@aspen-os/platform/server`, `@aspen-os/platform/client`, `@aspen-os/platform/server/db-schemas` — never bare `@aspen-os/platform`. Domain modules in `packages/*` are passed as an array to the platform.
- Server lifecycle: `TenantPlatform.create(config, modules)` (validates `$dependencies`, calls `$initialize(units)`, returns proxy) → `$prepareInfra()` (schemas/ACL/events merged, `pushSchema()`, then `$prepareRuntime()` per module) → `run(tenantId, fn)` → `$cleanup()` (must unregister every schedule/subscription). Client class `Platform` (zero-tenant `run(fn)`) exists only in `@aspen-os/platform/client`.
- `run(tenantId, fn)` is the only server signature — no zero-arg overload. `"$global"` routes to the control-plane DB; anything else resolves the per-tenant pool (physical isolation, `TenantResolver`). Eight server units: `db auth audit logs pubsub storage rpc kvStore`.
- A normal module has `src/module.ts` (`static create`, `readonly $name` kebab-case, `$dependencies`, `$initialize`, `$prepareInfra`/`$prepareRuntime`/`$cleanup`), `auth.ts` (`defineAcl`), `pubsub.ts` (events + `EventMap`), `types.ts`, `db-schemas/`, `schemas/`, `workflows/` (one action per file under `workflows/<entity>/<verb>.ts`, composed via `workflows/index.ts` router). No cross-package barrels; each package maps `#/*` to its own `./src/*` (root has no `paths` — never use another package's `#/`).
- DB: Drizzle `pushSchema()` during preparation, never migration files. Domain IDs are `uuidv7().primaryKey()`; timestamps `timestamp({ withTimezone: true })`; TS keys equal snake_case column names (`owner_id: text().notNull()`, never a name string inside the builder). No explicit FKs/`relations()` on domain tables. camelCase at Zod/event boundaries, snake_case at DB writes (`?? null`) — see `CODING_CONVENTIONS.md` §3.
- Validation is Zod (`Create/Update<Ent>Schema` + `z.infer`); Zod is the single validation library for domain schemas, oRPC and docs. Workflows: `Workflow.name().input().handler()` + `ctx.step.run()` (durable); RPC `health.check` + `getUnsubscribedProducedTopics()` is liveness (pg-boss starts lazily, `publish()` auto-creates queues, unsubscribed topics warn).
- Single-owner surfaces — do not recreate: `@aspen-os/dms` (files), platform `comms` unit (notifications/inbox + `comms.message-sweeper` outbox cron; never a `comms.deliver` topic), `@aspen-os/notes` (notes), `@aspen-os/announcement` (`$name = "announcement"`, `$dependencies = ["hrCore"]`, publishes `announcement.published`; comms delivers), `@aspen-os/calendar` (sole reminder surface incl. task reminders via task bridge; never a second `task_reminder`).

## Hooks and lint

- `.oxlintrc.json`: `correctness`/`pedantic`/`perf`/`suspicious` are errors (`typeAware`/`typeCheck` currently commented out, not enforced). Enforced: `TODO`/`FIXME` comments, import cycles, non-kebab-case filenames (except `**/$*.ts(x)` route files). `.agents/**`, `tools/**` ignored.
- Pre-commit hook runs `bun fmt --staged` plus `bun check:lint -- {files}` on staged js/ts; commit-msg hook is `bun scripts/commitlint.ts --edit {1}` (custom zero-dep script, not `commitlint`). Allowed types: `chore docs feat fix refactor release revert test`; header `≤100` chars as `<type>[(scope)][!]: <subject>`, lower-case subject, no trailing period. There is no `lint-staged` field in root `package.json`.
