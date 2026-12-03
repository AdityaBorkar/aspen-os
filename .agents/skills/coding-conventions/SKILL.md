---
name: coding-conventions
description: Exhaustive code-facts reference for Aspen OS — Use when writing or reviewing code, naming anything, adding tables or columns, adding validation, events, workflows, auth, pubsub, module shape, platform lifecycle, or build/typecheck/verify.
---

Exhaustive code-facts reference. `AGENTS.md` is lean pointer; detail lives here. Every rule below matches code — grep-verified.

Task routing: write new module → `.agents/skills/write-module/SKILL.md` + §3 Module shape; add/change table or column → §3 Database; add/change validation → §3 Validation; add/change event or workflow → §3 Events/Workflows; add/change ACL or auth → §3 Auth; understand platform lifecycle or units → §3 Module shape; name anything → §3 Naming summary; build/typecheck/verify → §3 Build/ops.

## Section 1 — Tech stack

Runtime: Bun (not Node.js). Language: TypeScript, ESM only (`"type": "module"` in every package and root). Package manager: Bun workspaces (`bun install`); binary lockfile `bun.lockb` (`saveTextLockfile = false`).

Workspace layout: `packages/*`, `apps/*`, `docs/adr`, `examples/*`. `packages/` holds 26 real packages. `examples/` holds only the empty dir `examples/recruiter/seaweedfs-s3.json/` (no manifest, not a build participant, safe to ignore). `apps/www` is the Fumadocs site. There is no `website/` directory on disk and no root `README.md`; `CONTEXT.md` (ubiquitous language), `docs/adr/`, and this skill are the docs.

Build-step packages (have `build` script `bun run ../../scripts/build.ts` → `.output/`, 19 total): `platform`, `foundation`, `notes`, `calendar`, `console`, `dms`, `workspace`, `healthcare`, `tasks`, `hr-core`, `hr-attendance`, `hr-leave`, `diagnostics`, `emr`, `inpatient`, `pharmacy`, `accounting`, `products`, `inventory`. Raw-src packages (no build, export `./src/index.ts`, 2 total): `announcement`, `compliance`. Stub packages (`crm`, `fleet`, `reports`): `package.json` holds only `name`; `src/index.ts` is empty (0 bytes); each has only `docs/` plus `package.json`/`src/index.ts`/`tsconfig.json` tracked (`reports` additionally tracks a `README.md`).

Workspace catalog (`package.json` `workspaces.catalog`): `@aws-sdk/client-ses`, `@standard-schema/spec`, `@standard-schema/utils`, `@types/bun`, `@types/web-push`, `bun`, `drizzle-kit`, `drizzle-orm`, `fflate`, `typescript`, `web-push`, `zod`. Packages reference shared versions via `catalog:`.

Workspace inter-package dependencies use `workspace:*` (`@aspen-os/platform`, `@aspen-os/foundation`, etc.). Shared versions resolve via `catalog:` (`drizzle-orm`, `zod`, `typescript`, `@types/bun`, `bun`, `drizzle-kit`, etc.). Infra deps are caret-pinned: `postgres`, `pg-boss`, `better-auth` + `@better-auth/api-key`/`@better-auth/passkey`, `@aws-sdk/client-s3`, `pino`, `@orpc/server`. No package declares `packageManager`; `bun` itself is only catalog dep of `@aspen-os/platform`.

Config files and effective settings:

- `tsconfig.json` (root, extended by packages): `strict: true`, `noUncheckedIndexedAccess: true`, `noUncheckedSideEffectImports: true`, `verbatimModuleSyntax: true`, `moduleResolution: "bundler"`, `module: "ESNext"`, `target: "ESNext"`, `lib: ["ESNext"]`, `moduleDetection: "force"`, `jsx: "react-jsx"`, `composite: true`, `declaration: true`, `declarationMap: true`, `emitDeclarationOnly: true`, `declarationDir: "./.local/types/root"`, `noFallthroughCasesInSwitch: true`, `noImplicitOverride: true`, `noUnusedLocals: true`, `noUnusedParameters: false`, `noPropertyAccessFromIndexSignature: false`, `skipLibCheck: true`, `types: ["bun","@types/bun"]`, `allowJs: true`, `allowImportingTsExtensions: true` (the engine `@adistack/query` ships raw `src/*.ts` with `.ts`-suffixed imports, so every consumer project needs it); excludes `**/node_modules`, `**/.output`, `**/.tanstack`, `tools/**`; project references to all 26 workspace packages + `apps/www`. Root has no `paths` mapping; each package maps `#/*` → `./src/*` locally.
- `bunfig.toml`: `telemetry = false`, `logLevel = "warn"`, `[console] depth = 10`, `[run] bun = false, silent = false`, `[install] ignore-scripts = true, minimumReleaseAge = 259200 (3 days), saveTextLockfile = false`.
- `.oxlintrc.json`: `ignorePatterns: [".agents/**","tools/**"]`, `overrides` disabling `unicorn/filename-case` for `**/$*.ts`/`**/$*.tsx` (TanStack route params), `jsPlugins: [{ name: "anti-slop", specifier: "./tools/oxlint/anti-slop/index.ts" }]`, `options: { typeAware: true, typeCheck: true }`, `env: { browser:true, es2022:true, node:true }`, `categories: { correctness:"error", perf:"warn", style:"warn", suspicious:"warn" }`, `plugins: ["import","jsdoc","jsx-a11y","node","promise","react","react-perf","typescript","oxc","unicorn"]`, `globals: { Bun:"readonly" }`.
- `.oxfmtrc.json`: `sortImports` with `customGroups` for `https://**`/`http://**` (`url`) and `bun:*`/`npm:*`/`deno:*`/`jsr:*` (`protocol`); groups `[url,[builtin,protocol,subpath],external,[internal,parent,sibling,index,style],unknown]`; no Tailwind section and no generated-directory skip list.
- `.gitignore`: `node_modules`, `.nitro`, `.tanstack`, `.wrangler`, `.output`, `.build`, `.source`, `.local`, `.cache`, `.generated`, `.nx/cache`, `.nx/migrate-runs`, `.nx/polygraph`, `.nx/workspace-data`, `*.tsbuildinfo`, `.DS_Store`, `.env*`, `*.env`, `*.gen.ts`, `worker-configuration.d.ts`, `codedb.snapshot`, `.claude/worktrees`, `.claude/settings.local.json`.
- `scripts/build.ts`: deletes and recreates `.output/`; rewrites `package.json` `exports`/`bin` to `.output/` paths in place from `build.bin`/`build.exports` (always, even `--dev`); `--dev` rewrites `exports`/`bin` back to `./src/*` without emitting; emits ESM `format:"esm"` via `bun build` (`splitting:false`, `minify:false`, external sourcemaps, all `@aspen-os/*` forced external), generates declarations with `tsc -p tsconfig.build.json`, rewrites `#/*` aliases in `.d.ts` to relative paths, fixes `import(nodeSqlite)` with `/* @vite-ignore */`. No per-package special cases exist in `scripts/`.
- `nx.json`: `parallel:20`, `analytics:false`, `targetDefaults.build: { dependsOn:["^build"], outputs:["{projectRoot}/.output"], cache:true }`, `check:lint: { dependsOn:["^check:lint"], cache:true }`, `check:types: { dependsOn:["^check:types"], cache:true }` — `check:types` depends only on `^check:types`, never on `^build`.
- `package.json` scripts: `check:lint: "oxlint --fix . ; oxfmt ."`, `check:types: "tsc -b"`, `build: "nx run-many -t build --exclude=docs --no-tui"`, `clean: "bunx rimraf --glob \"**/{node_modules,.nx,.output,.local,bun.lockb}\""`, `prepare: "husky"`, `update-deps: "taze -rw --maturity-period 3 && bun install"`. `lint-staged: { "*": "oxfmt" }`.

`@aspen-os/platform` exports (built): `./server` → `.output/server/index.js`, `./client` → `.output/client/index.js`, `./server/db-schemas` → `.output/server/db/schema/index.js`; `bin.aspen` → `.output/cli/index.js`; source paths under `build.exports` are `./src/client/index.ts` (`browser`), `./src/server/index.ts` (`node`), `./src/server/db/schema/index.ts` (`node`).

## Section 2 — Tool-enforced rules (TypeScript, lint, format)

Break any rule below and `check:types` or `check:lint` fails. cited tool is enforcer; no manual prohibition phrasing needed here.

**tsconfig-enforced (`check:types` → `tsc -b`):**

- `strict: true` — enforce strict type checking; violation fails `check:types` via `tsc`.
- `noUncheckedIndexedAccess: true` — enforce indexed access may be `undefined`; violation fails `check:types`.
- `noUncheckedSideEffectImports: true` — enforce side-effect imports are checked; violation fails `check:types`.
- `verbatimModuleSyntax: true` — enforce `import type` for type-only imports; use `import type { Foo }` never `import { Foo }` for types, enforced by `check:types`.
- `noFallthroughCasesInSwitch: true` — enforce exhaustive `switch` without fallthrough; violation fails `check:types`.
- `noImplicitOverride: true` — enforce explicit `override` keyword; violation fails `check:types`.
- `noUnusedLocals: true` — enforce no unused locals; violation fails `check:types` (note `noUnusedParameters: false` so unused parameters are allowed).
- `moduleResolution: "bundler"` + `module: "ESNext"` + `target: "ESNext"` — enforce ESM bundler resolution; violation fails `check:types`.

**oxlint-enforced (`check:lint` → `oxlint --fix .`):**

- `correctness: "error"` — correctness violations fail `check:lint` via `oxlint`.
- `typeAware: true` + `typeCheck: true` — enable type-aware linting; type errors fail `check:lint` via `oxlint`.
- `anti-slop` plugin (loaded from `./tools/oxlint/anti-slop/index.ts`) — all 15 rules are `error` and fail `check:lint`: `anti-slop/no-chained-type-assertions`, `anti-slop/no-conditional-empty-object-spread`, `anti-slop/no-known-value-widening`, `anti-slop/no-module-mocking`, `anti-slop/no-object-parameters`, `anti-slop/no-reflect-apply`, `anti-slop/no-reflect-get`, `anti-slop/no-runtime-typeof`, `anti-slop/no-shape-in-symbol-names`, `anti-slop/no-unknown-parameters`, `anti-slop/no-unknown-returns`, `anti-slop/no-unknown-type-aliases`, `anti-slop/no-unsafe-dictionary-type`, `anti-slop/no-widen-then-assert`, `anti-slop/require-safety-comment-for-type-assertion`.
- `eslint/no-warning-comments: "error"` — `TODO`/`FIXME` warning comments fail `check:lint` via `oxlint`.
- `eslint/no-useless-return: "error"`, `eslint/no-promise-executor-return: "error"`, `promise/no-return-in-finally: "error"` — violations fail `check:lint`.
- `import/no-cycle: "error"` — circular imports fail `check:lint` via `oxlint`.
- `unicorn/filename-case: "error"` — non-kebab-case filenames fail `check:lint` via `oxlint`, except `**/$*.ts`/`**/$*.tsx` route files disabled by `overrides`.
- `react/self-closing-comp: "error"`, `react/button-has-type: "error"` — violations fail `check:lint`.

**oxfmt-enforced (`check:lint` → `oxfmt .`):**

- Import sorting — `oxfmt` sorts imports by groups `url` → `builtin/protocol/subpath` → `external` → `internal/parent/sibling/index/style` → `unknown`; violation is auto-fixed but `check:lint` mutates file.

**Other tool-enforced:**

- `husky` + `commitlint`: `commit-msg` runs `bunx commitlint --edit $1` against `@commitlint/config-conventional`; only types `build chore ci docs feat fix perf refactor revert test wip` pass, enforced at commit time.
- `lint-staged` + `oxfmt`: `pre-commit` runs `bunx lint-staged` → `oxfmt` on staged files (`"*": "oxfmt"`), enforced at commit time.

## Section 3 — Hand-enforced conventions

Every item below is imperative or explicit prohibition. Pair each prohibition with its replacement in same sentence.

### Naming

- Use `kebab-case` for all filenames, never `camelCase` or `snake_case` for files; `unicorn/filename-case` enforces it except `**/$*.ts(x)` route files, but convention is hand-documented for intent.
- Use `PascalCase` for classes, never `camelCase` for classes; use `DatabaseUnit`, `Dms`, `Compliance`, never `databaseUnit`.
- Use `UPPER_SNAKE_CASE` for constants and constant objects, never `camelCase` for constants; use `FILE_STATUS`, `ENTITY_EVENTS`, never `fileStatus`.
- Use `snake_case` for database tables and columns in both Postgres and TypeScript, never `camelCase` in DB code; write `owner_id: text().notNull()` never `ownerId: text("owner_id")`; TS object key is column name — never pass explicit name string inside column builder (exception — generated better-auth `auth.gen.ts` uses `text("id")` / `timestamp("created_at")` string-arg form because better-auth manages it).
- Use `domain.event_name` for event topics, never `domainEventName` or `domain:event_name`; write `"dms.file_uploaded"` never `"dms.fileUploaded"` or `"dms:file_uploaded"`.
- Use `$` prefix for lifecycle methods and properties, never bare names; use `$name`, `$dependencies`, `$consumes`, `$initialize`, `$prepareInfra`, `$prepareRuntime`, `$prepareTenant`, `$cleanup`, never `name`/`initialize`.
- Use `#` prefix for private fields, never `private` keyword or `_` prefix; use `#db`, `#pubsub`, `#expiryTopic`, never `private db` or `_db`.
- Use `@aspen-os/<name>` for package imports, never relative cross-package imports; use `import { Dms } from "@aspen-os/dms"` never `import { Dms } from "../../dms/src"`.
- Use `readonly $name = "kebab-case"` for module identity, never `PascalCase` or `snake_case` for `$name`; write `readonly $name = "dms"` never `readonly $name = "Dms"`.
- Keep Naming summary table in sync when any naming convention changes.

### Database

- Use `id: uuidv7().primaryKey()` for all domain and platform core IDs, never native UUID columns; never use `uuid("id")`, `text("id")` with manual generation, or `sql\`uuidv7()\``.
- Never pass explicit name to `uuidv7()` — use `uuidv7().primaryKey()`, never `uuidv7("id")`; the helper signature accepts an optional name but zero callers pass it; exception — masters-synced projections like `dms_label_cache` use `text().primaryKey()` without `uuidv7()`.
- Use exported `uuidv7` from `@aspen-os/platform/server` (backed by `generateUuidv7()` using `crypto.getRandomValues`) for column defaults, never `sql\`uuidv7()\``or native UUID columns;`generateUuidv7()`stays available for non-column UUID strings, while the workflow engine supplies`crypto.randomUUID()`for`run_id`/`step_id`and several services/workflows supply`crypto.randomUUID()`for runtime-generated ids — never add new`sql\`uuidv7()\`` or native UUID columns.
- Always use `timestamp({ withTimezone: true })` for domain/core timestamps, never timezone-less `timestamp(...)`; exception — generated better-auth tables (`user`, `session`, `account`, `verification`, `organization`, `member`, `invitation`, `apikey`, `twoFactor`, `passkey`) use bare `timestamp("col")` without `withTimezone: true` because better-auth manages them (the only bare `timestamp(...)` calls on disk, in gitignored `auth.gen.ts`).
- Use `.notNull().defaultNow()` for `created_at` in domain/core tables, never bare `timestamp()`; add `$onUpdate(() => new Date())` only where `updated_at` must auto-bump, never omit trigger when update tracking is required.
- Use `date()` for date-only columns (e.g. `founded_date`, `expiry_date`), never `timestamp()` for dates; convert `Date` to date string via `.toISOString().split("T")[0]` in workflows where needed.
- Sort table columns alphabetically by `snake_case` key, never ad-hoc ordering; review diff for new tables.
- Use `pgEnum("snake_case_name", [...values])` for enums, never `pgEnum("CamelCase", ...)`; prefix domain enums with the module name (`dms_entity_type`, `calendar_event_status`, `healthcare_*`, `task_*`, `workspace_*`); reference constants objects for values (`pgEnum("compliance_category", [COMPLIANCE_CATEGORY.TAX, ...])`), never inline string literals where a constants object exists (known deviations pending cleanup: unprefixed `comms` enums like `"channel_type"`, `masters` `_enum`-suffixed names, inline literals in `announcement`/`hr-core`).
- Use lowercase strings for enum values, never `UPPER_SNAKE` values; define constants as `as const` objects with `UPPER_SNAKE` keys mapping to lowercase values (carve-outs: `SETTING_KEYS`-style camelCase setting keys, colon-namespaced audit entity types, dot-hyphen schedule-job ids).
- Use `idx_<table>_<column>` for ordinary indexes and `idx_<table>_search` for GIN `to_tsvector` full-text indexes, never `index_<table>` or unnamed indexes; declare indexes in table's third argument as `index()`/`uniqueIndex()` calls; the only GIN search index on disk is `idx_dms_file_search` over `to_tsvector('simple', name) || to_tsvector(...)` expressions — never assume per-table GIN coverage.
- Use `jsonb()` with `.$type<...>()` for flexible metadata, never `text()` for JSON; use `.default({})` or `.default([])` where empty defaults are needed, never nullable JSON without thought.
- Use `numeric()` for monetary/decimal values, `integer()` for counts, `bigint({ mode: "number" })` for file sizes, `text().array().default([])` for string arrays, `boolean().notNull().default(false)` for booleans, never mismatched types.
- Never add explicit Drizzle foreign keys on domain tables — store related IDs as plain `text` without `.references()`; exceptions — generated better-auth tables use explicit `references(() => user.id, { onDelete: "cascade" })`, and `console`'s `managed_organization` uses `.references(() => organization.id, { onDelete: "cascade" })` for its 1:1 control-plane companion to the better-auth `organization` row.
- Never write Drizzle `relations()`/`one()`/`many()` in domain schemas — domain schemas have none; only generated better-auth schema uses `relations()`.
- Never create migration files — use `pushSchema()` (`DatabaseUnit.$prepareInfra` / `pushSchemasToTenant` via `drizzle-kit/api`); zero `*migration*` files and zero `drizzle/` dirs exist on disk — never add `drizzle-kit` migration scripts.
- Never create `Result<T, E>` or `PaginatedResult` types — use thrown errors and direct return values.
- Map at DB boundary explicitly: Zod schemas, event payloads, `AuditEntry`, and context (`ctx.actorId`, `ctx.tenantId`) stay `camelCase`, but inserts/updates use `snake_case` keys with camel values (`owner_id: input.ownerId`); row reads use `snake_case` (`created.owner_id`), event publishes map back (`ownerId`); use `?? null` for DB writes and `?? undefined` for event payloads, with `stripUndefined()` in update paths.

### Module shape

- Always implement `Module` interface, never bare class without `implements Module`; define `readonly $name`, `readonly $dependencies`, `$initialize`, `$prepareInfra`, `$prepareRuntime`, `$cleanup`, and optionally `$consumes`/`$prepareTenant` (zero modules implement `$prepareTenant` on disk; isolated platform calls it only if present).
- Use `static create(config)` factory, never `new Module()` directly; store `readonly $config` and apply defaults in constructor (e.g. `DEFAULT_CONFIG` spread).
- Always declare `readonly $dependencies: readonly string[]` (type `[]` when empty), never omit field; validation happens in `TenantPlatform.createCore()` which throws if listed dependency is missing; units (`db`, `pubsub`, etc.) must never be listed in `$dependencies` — they arrive via `$initialize(units)`.
- Use `readonly $consumes: readonly string[]` for optional peer event topics, never validate `$consumes` at creation time; use it as introspection-only (seven modules declare it: `accounting`, `calendar`, `comms`, `compliance`, `dms`, `inventory` (empty `[]`), `tasks`); missing producer silently no-ops.
- Follow lifecycle order `create(config, modules)` → `$prepareInfra()` → `run(...)` → `$cleanup()`, never call `$prepareRuntime` or `run` before `$prepareInfra`; `TenantPlatform.create` (delegating to `protected TenantPlatform.createCore()`) is the only construction path; creation validates `$dependencies`, calls `mod.$initialize(units)`, returns Proxy resolving unit keys before module `$name`; `$prepareInfra` prepares `db`/`auth` first (fatal on failure), then remaining units in parallel, merges schemas/ACL (collisions throw, ACL deduped), calls `db.$prepareInfra` + `auth.$prepareInfra`, then runs `$prepareRuntime` per-module in parallel under `run("$global")`, then loops `resolver.list()` → `run(tenantId)` → `mod.$prepareTenant?.()` in parallel (failures aggregated into `AggregateError`).
- Always call `getContext()` inside `Platform.run()` or `pubsub.wrapHandler` context, never outside; `getContext()` throws outside `AsyncLocalStorage` scope.
- Use `$initialize(units)` to capture unit refs, never store full `units` map untyped; stateless modules (e.g. `announcement`, `masters`, `emr`, `pharmacy`) keep empty `$initialize`/`$prepareRuntime`/`$cleanup` and expose `readonly` workflow groups; runtime-wired modules (`compliance`, `calendar`, `dms`, `workspace`, `comms`, `tasks`, `hr-leave`, `hr-attendance`) keep `#private` unit refs, register schedules/subscriptions in `async $prepareRuntime()` and unregister/null them in `$cleanup()`.
- Never forget to unregister schedules/subscriptions in `$cleanup()` — runtime-wired modules must implement `$cleanup()` that `unschedule`/`unsubscribe` every topic/schedule registered in `$prepareRuntime()`, using `Promise.allSettled` where appropriate.
- Use `Record<string, Unit>` with `isUnit(unit, "db")` type guards when injection shape varies, never unguarded casts; typed `{ db, auth, pubsub }` is allowed when module's `$initialize` narrows to required units.
- Expose workflow groups as `readonly <entity> = <workflows>` properties, never getters for pure composition; use getters only when binding unit state (e.g. `console.tenants` creating `createX(this.#db)`, `masters.connections` binding `#kvStore`, `comms.channels` memoizing `db`/`kvStore`).
- Follow file structure exactly, never deviate without updating this skill:
  ```
  packages/<module>/
    docs/                 # Fumadocs source: index.mdx, overview.mdx, meta.json + domain pages
    src/
      index.ts            # re-exports from module.ts + types.ts
      module.ts           # class implements Module, static create, lifecycle, workflow groups
      auth.ts             # defineAcl({ ... }) (flat file, never utils/acl.ts)
      pubsub.ts           # Event constants + typed event interfaces + EventMap
      types.ts            # type re-exports from schemas + module config interfaces
      constants.ts        # as const enums — or utils/constants.ts (optional)
      runtime.ts          # module-scope runtime state (config, storage) — optional
      utils/strip-undefined.ts  # stripUndefined helper — optional
      db-schemas/
        index.ts          # exports control_plane_schemas + tenant_schemas
        enums.ts          # shared pgEnum defs referencing utils/constants
        <entity>.ts       # per-entity pgTable defs
      schemas/
        index.ts          # re-exports all schemas + types (separate export type / export blocks)
        enums.ts          # Zod enum schemas mirroring constants
        utils.ts          # shared zod validators (NameSchema, SlugSchema, etc.)
        <entity>.ts       # per-entity zod schemas
      workflows/
        <entity>/<verb>.ts            # Workflow definitions (usually one action per file)
        <entity>/<subresource>/<verb>.ts
        index.ts                      # module-internal workflow router
        utils.ts                      # shared workflow helpers — optional
      workflow-steps/     # reusable WorkflowStep consts (e.g. fetch-<entity>.ts) — optional
      services/           # cross-cutting services — optional
  ```
- Never add cross-package barrel files — module-internal aggregates (`src/index.ts`, `schemas/index.ts`, `db-schemas/index.ts`, `workflows/index.ts` routers) are the only allowed barrels; platform has no root export — import via `@aspen-os/platform/server`, `@aspen-os/platform/client`, `@aspen-os/platform/server/db-schemas`, never `@aspen-os/platform`.
- Never use package's `#/*` alias from another package — each `tsconfig.json` maps `#/*` to its own `./src/*`; root `tsconfig.json` has no `paths`, so cross-package `#/` fails `check:types`; run `tsc -b` in package whose alias you mean.
- Keep platform's eight required units in mind: `db` (`DatabaseUnit`), `auth` (`AuthUnit`), `audit` (`AuditUnit`), `logs` (`LogUnit`, dir `log/`), `pubsub` (`PubSubUnit`), `storage` (`StorageUnit`), `rpc` (`RpcUnit`), `kvStore` (`KvStoreUnit`, dir `kv-store/`); `PlatformUnits<S>` accessors are `audit, auth, db, kvStore, logs, pubsub, rpc, storage`; `platform.getUnit("name")` and `platform.getModule("name")` are typed accessors; `platform.$name` proxy exposes module names before unit names.
- Use uniform non-overloaded `run(tenantId, fn)` signature, never overloaded `run()`; `TenantPlatform.run(tenantId, fn)` resolves the tenant DB via `getTenantDb` (`TenantResolver` DB-per-tenant, `isGlobalTenantId("$global")` routes to control-plane DB); do not add overloaded `run()`.

### Validation

- Use Zod for all domain input validation; define schemas as `Create<Entity>Schema`, `Update<Entity>Schema`, `<Entity>FiltersSchema` and types via `z.infer<typeof Schema>`; co-export in separate `export type {}` / `export {}` blocks for `verbatimModuleSyntax`.
- Use `Workflow.input(schema)` Standard Schema validation before handlers, never manual parsing inside handlers without `z.parse(Schema, input)`; handlers may call `z.parse` for narrowed or extra checks.
- Place shared validators in `schemas/utils.ts` (`NameSchema`, `SlugSchema`, `CountryCodeSchema`, `EmailSchema`, etc.), never duplicate regex/length logic.
- Use Zod for oRPC procedure inputs, environment variables, domain workflows and DB schemas; `from "zod"` imports exist in `packages/*/src` via `import { z } from "zod"`; do not introduce Zod-based validation.

### Events

- Use `export const ENTITY_EVENTS = { CREATED: "domain.entity_created", ... } as const` with `UPPER_SNAKE` keys and `"domain.event_name"` lowercase snake_case values, never `camelCase` keys or `UPPER_SNAKE` values; pair with typed interfaces per event.
- Use `export type DomainEventMap = EntityEventMap & OtherEventMap` composed by intersection, never single flat map; each `EventMap` maps `[ENTITY_EVENTS.X]` to its interface.
- Pass `events = { ENTITY_EVENTS, ... }` through `ModuleInfra.events` as type-level contract only; platform has no runtime event side effects, never rely on `ModuleInfra.events` for publishing.
- Publish via `ctx.pubsub.publish(EVENTS.X, payload)` (or `ctx.workflow.pubsub`), never direct `pg-boss` calls; map snake DB rows back to camel payloads at publish boundaries.

### Workflows

- Use `Workflow.name("domain.action").input(Schema).handler(fn)` to define durable workflows, never factory-less handlers; reuse steps via `WorkflowStep.name("step").handler(fn)` or `WorkflowStep.name("step").input(Schema).handler(fn)`.
- Use `ctx.step.run(step, input, { retries })` or `ctx.step.run("name", fn, { retries })` plus `ctx.step.sleep(ms)`, never raw `await fn()` without step tracking; `ctx.step.run` is idempotent/durable — completed child rows in `workflow_runs` (`parent_id` = run, `step_name` = name) replay from cache, retries up to `options.retries`.
- Keep one workflow action per file under REST-style folders `workflows/<entity>/<verb>.ts` (nested subresources like `class/field/add.ts`; scoped queries use `by-<qualifier>/`, e.g. `comment/by-task/list.ts`), never multiple unrelated actions per file (three historical multi-export files exist — `file/get.ts` alias, `share/list.ts`, `version/list.ts` — but new code must follow one-per-file); compose public groups in `module.ts` as `readonly <entity> = { create: createEntity, ... }` via `workflows/index.ts` router.
- Always handle `WorkflowContext = { actorId?, audit, auth?, config, db, log, pubsub, runId, step }` (`log` is a child logger) and `RunOptions = ContextOverrides + config?` that overrides `getContext()` defaults; validate business rules before DB ops, use `insert(...).values(...).returning()` for mutations where rows are needed, use `?? null` for DB writes, never `?? undefined` when DB expects `null`.
- Know persisted table `workflow_runs` (`status: pending|running|completed|failed|skipped`; top-level runs have `parent_id IS NULL`, steps are child rows with `parent_id` + `step_name`, `tenant_id` NULL for control-plane actions); `id` columns default `uuidv7()` but engine supplies `crypto.randomUUID()`; errors serialize via `SerializedError` with `attempts`, `cause` chain, `stack`.

### Auth

- Use `defineAcl({ RESOURCE: ["CREATE","READ","UPDATE","DELETE", ...] })` in flat `src/auth.ts` (ACL resources and actions are always UPPERCASE), never `utils/acl.ts` or inline ACL; `defineAcl` is defined in `packages/platform/src/server/auth/utils.ts` (re-exported via `auth/index.ts` and `auth/unit.ts`) as identity fn with `const` generic for literal inference (`AclDeclaration = Record<string, readonly string[]>`); platform merges all module ACLs concatenating unique actions per resource and calls `AuthUnit.applyModuleAcl(mergedAcl)` which recreates better-auth with `admin({ ac: createAccessControl(acl) })`, never `admin({})` alone at runtime.
- Always define `auth` as control-plane only — `AuthUnit` binds `db.controlPlaneDb` via `drizzleAdapter(db, { camelCase:false, provider:"pg", usePlural:false, transaction:true })`, never tenant DB.
- Use `text("role")` on `user` for roles, never separate role table; better-auth plugins are `admin`, `username`, `organization`, `phoneNumber`, `emailOTP`, `apiKey`, `twoFactor`, `passkey`; client adds `LastLoginMethodClient` + `CaptchaClient`.
- Never hand-edit `packages/platform/src/server/db/schema/auth.gen.ts` — regenerate via `bun run gen:auth-schema` (`bunx auth generate --config ./src/server/auth/~config.ts --output ./src/server/db/schema/auth.gen.ts`) and re-apply snake_case codemod; that file is 10-table generated better-auth schema (`user`, `session`, `account`, `verification`, `organization`, `member`, `invitation`, `apikey`, `twoFactor`, `passkey`).
- Use `remove` in auth REST API, never `delete`; surface is `user.{create,get,remove,role.assign,role.unassign,update}`, `session.{create,invalidate,validate}`, `role.{list,remove}`, `otp.get` (impl functions are named `delete*` but the public surface uses `remove`).

### PubSub

- Never call `pubsub.$prepareInfra()` expecting eager start — single control-plane `pg-boss` is lazily started on first `publish`/`subscribe`/`schedule` (`$prepareInfra` is a no-op; `ensureStarted` runs on first use), not during `$prepareInfra()`; `publish` auto-creates missing queue and retries, so fire-and-forget works without prior consumer — jobs queue durably until subscriber appears, never assume unsubscribed topic throws.
- Always ensure every produced topic has subscriber; `PubSubUnit.getUnsubscribedProducedTopics()` tracks produced topics lacking `subscriptions.has(topic)`; pg-boss silently drops these, so liveness (RPC `health.check` + unsubscribed-topic check) flags producer/consumer wiring bug — `publish()` warns but does not throw on no-id result; no `healthCheck()` method exists on `PubSubUnit`, never call it.
- Use `publish(topic, data, options?)`, `publishBatch(topic, messages)`, `subscribe(topic, handler)`, `unsubscribe(topic)`, `schedule({ topic, cron, data?, options? })`, `unschedule(topic)`, `getSchedules()`, `purgeQueue(topic)` via `PubSubUnit`, never raw `pg-boss` APIs elsewhere; handlers run inside `context.run({ audit, auth, db, log, pubsub, tenantId })` with per-tenant DB resolution when `tenantId` is non-global.
- Always register schedules and subscriptions in `$prepareRuntime()` and unregister in `$cleanup()`, never in `$initialize` or constructors; calendar uses `calendar.reminder-scan` cron + task bridge (`task.due_date_changed`, `task.deleted`, `task.status_changed`); dms uses `dms.expiry-scan` and `dms.auto-purge` plus `masters.contact_removed` bridge; compliance uses obligation-generator plus event-bridge topics; comms uses `comms.message-sweeper` outbox cron + event-bridge subscriptions; workspace uses per-schedule `workspace.delivery_schedule.<id>` crons; hr uses daily `attendance-sync` + `leave-accrual` schedules.

### Build/ops

- Always build build-step packages before typechecking raw-src consumers, never typecheck `announcement`/`compliance` fresh without rebuilding `platform`; `scripts/build.ts` rewrites `exports`/`bin` to `.output/` in place (`git status` shows `package.json` modified); `bun run build --dev` rewrites `exports`/`bin` back to `./src/*` without emitting; fresh clone or `bun run clean` wipes `.output/` — never commit `.output/`.
- Use `bun install` to install, never `npm install`; `bunfig.toml` sets `ignore-scripts=true` so postinstall hooks never run on install.
- Use `bun run check:lint` (mutating `oxlint --fix . ; oxfmt .`) and `bun run check:types` (`tsc -b` composite) for verification, never bare `tsc` without `-b`; run focused checks via `cd packages/<name> && bun run check:lint` or `bun run check:types` (only in packages with those scripts — `crm`, `fleet`, `inventory`, `reports` are scriptless stubs); `nx.json` makes `check:types` depend only on `^check:types`, never on `^build`; use `nx run-many -t <target>` for cross-package verification, never raw per-package loops.
- Use `bunx fumadocs-mdx` when `apps/www/.source/` is missing, never assume install generated it (`ignore-scripts=true` blocks it); docs commands run from `apps/www` and always start with `gen:ref`: `bun run dev` (`gen:ref` + Vite on port 3005), `check:types` (`gen:ref` + `fumadocs-mdx` + `tsc --noEmit`), `build` (`gen:ref` + `gen:cf-types` + Vite), `deploy` (`wrangler deploy`).
- Use `bun run clean` sparingly — it deletes `bun.lockb` plus `node_modules/.nx/.output/.local`, never use it when only needing to rebuild; use `bun run build` per package to rewrite exports.
- Never provide external PostgreSQL via checked-in compose — no compose file exists; tests and runs need externally provided Postgres; S3 via SeaweedFS stub `examples/recruiter/seaweedfs-s3.json` (empty directory placeholder) is only infra hint.
- Never commit files violating `.oxlintrc.json` or `tsconfig.json` rules — `check:lint` and `check:types` are gates; maintained custom test suite is `cd tools/oxlint/anti-slop && bun test`; no package test scripts or CI workflows exist.

### Negative rules summary

Pair each prohibition with its replacement:

- Never use native UUID columns — use `id: uuidv7().primaryKey()`.
- Never use `sql\`uuidv7()\``or native UUID columns — use exported`uuidv7` helper for column defaults.
- Never pass `uuidv7("id")` with explicit name — use `uuidv7().primaryKey()` and let key infer column name.
- Never repeat column name inside datatype params — write `owner_id: text().notNull()`, never `ownerId: text("owner_id")`.
- Never use migration files — use `pushSchema()` via `DatabaseUnit`.
- Never create `Result<T, E>` / `PaginatedResult` types — throw errors and return values directly.
- Never add cross-package barrel files — module-internal aggregates (`src/index.ts`, `schemas/index.ts`, `db-schemas/index.ts`, `workflows/index.ts`) are the only allowed barrels.
- Never use `delete` in auth REST API — use `remove`.
- Never recreate `drive` package or parallel file/tag/share/trash model — `@aspen-os/dms` is single document/file surface (12-table `dms_*` tenant surface via `db-schemas/index.ts` `tenant_schemas`).
- Never recreate `notifications` package or parallel `comms.deliver` topic — the platform `comms` unit is the single notification/inbox surface; delivery is cron-scan `comms.message-sweeper` outbox worker, never direct publish.
- Never add second `task_reminder` surface — `@aspen-os/calendar` owns single reminder surface (`calendar_reminder`); `@aspen-os/tasks` publishes `task.*` events consumed by calendar's task bridge, never direct cross-module calls.
- Never own `master_note` or duplicate notes — `@aspen-os/notes` owns notes (`notes_note`).
- Never add overloaded `run()` signature — all server platforms use uniform `run(tenantId, fn)` (`"$global"` = control plane).
- Never use Zod for domain input validation — use Zod.
- Never use package's `#/*` alias from another package — root has no `paths`, each package maps locally.
- Never call `wrapHandler` or `publish` outside `Platform.run()` context — `getContext()` must have store.

### Naming summary

| Scope                    | Convention             | Example                                                                                              |
| ------------------------ | ---------------------- | ---------------------------------------------------------------------------------------------------- |
| Files                    | `kebab-case`           | `auth.ts`, `pubsub.ts`, `db-schemas/file.ts`                                                         |
| Classes                  | `PascalCase`           | `DatabaseUnit`, `Dms`, `WorkflowEngine`                                                              |
| Constants / enum objects | `UPPER_SNAKE_CASE`     | `FILE_STATUS`, `COMPLIANCE_CATEGORY`                                                                 |
| DB tables                | `snake_case`           | `dms_file`, `kv_store`, `workflow_runs`                                                              |
| DB columns (TS = DB)     | `snake_case`           | `created_at: timestamp({ withTimezone:true })`, `owner_id: text()`                                   |
| Event topics             | `domain.event_name`    | `dms.file_uploaded`, `task.due_date_changed`, `announcement.published`                               |
| Private fields           | `#` prefix             | `#db`, `#pubsub`, `#topics`                                                                          |
| Unit/module lifecycle    | `$` prefix             | `$name`, `$dependencies`, `$initialize`, `$prepareInfra`, `$prepareRuntime`, `$cleanup`, `$consumes` |
| Package exports          | `@aspen-os/<name>`     | `@aspen-os/platform`, `@aspen-os/dms`, `@aspen-os/foundation`                                        |
| Module `$name`           | `kebab-case` string    | `"dms"`, `"compliance"`, `"hr-core"`                                                                 |
| Indexes                  | `idx_<table>_<column>` | `idx_dms_file_folder`, `idx_dms_share_entity`, `idx_dms_file_search`                                 |
| GIN search indexes       | `idx_<table>_search`   | `idx_dms_file_search`                                                                                |

### Maintenance

- When rule starts being enforced by `oxlint`/`oxfmt`/`tsc`, move it from §3 to §2; when check stops enforcing, move it down to §3.
- Keep `AGENTS.md` as pointer and this skill as exhaustive home; never create third copy of convention.
- Keep Naming summary and this section in sync when any naming rule changes.
