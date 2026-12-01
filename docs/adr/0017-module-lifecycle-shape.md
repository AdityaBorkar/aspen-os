# 0017 — Module lifecycle and file shape

Every module implements `static create`, `$name`, `$dependencies`, `$initialize`, `$prepareInfra`/`$prepareRuntime`/`$cleanup`, with `auth.ts`, `pubsub.ts`, `types.ts`, `db-schemas/`, `schemas/`, `workflows/` in fixed layout, no cross-package barrels, and `#/*` mapping only to its own `./src/*`.

We chose rigidity over freedom so `TenantPlatform` can validate dependencies, merge schemas/ACLs/events, and proxy units before modules deterministically.
