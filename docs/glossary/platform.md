# Platform

Multi-tenant application kernel. Composable modules run on 8 units via `TenantPlatform`.

## Language

**TenantPlatform**:
Central runtime created by `TenantPlatform.create(config, modules)`; owns prepare/run/cleanup lifecycle.
_Avoid_: App, server, framework instance

**Tenant**:
Isolated customer scope backed by its own Postgres database; selected per-request via `run(tenantId, fn)`.
_Avoid_: Workspace (product sense), organization, client

**Control plane**:
The `"$global"` database holding auth tables, `managed_organization`, `tenant` records, and platform tables.
_Avoid_: Control-plane, controlplane, management DB

**Module**:
Domain unit with `$name`, `$dependencies`, `$initialize`, `$prepareInfra`/`$prepareRuntime`/`$cleanup`.
_Avoid_: Package (npm sense), plugin, service

**Unit**:
One of 8 fixed platform infra capabilities: `db auth audit logs pubsub storage rpc kvStore` (+ `comms` notifications/inbox).
_Avoid_: Module, UoM unit, service

**Workflow**:
Durable named operation `Workflow.name().input().handler()` with `ctx.step.run()` steps.
_Avoid_: Action, RPC, job

**WorkflowStep**:
Reusable step fragment `WorkflowStep.name()`; not directly callable.
_Avoid_: Workflow, helper

**Event**:
Domain fact string `domain.entity_verb` (e.g. `task.created`) plus typed `EventMap`.
_Avoid_: Topic, message

**Topic**:
pg-boss queue name subscribed/published by `PubSubUnit`; usually equals an event name.
_Avoid_: Event, queue

**RPC**:
oRPC procedure exposed under `/api/rpc` (e.g. `health.check`); distinct from workflows (`p.<module>.<group>.<verb>`).
_Avoid_: Workflow, REST endpoint
