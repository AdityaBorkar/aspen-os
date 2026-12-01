# 0011 — Durable workflows as the only write path

All state-changing operations run as named durable workflows (`Workflow.name().input().handler()` with `ctx.step.run()` steps, persisted in `workflow_runs`/`workflow_steps`); one action per file under `workflows/<entity>/<verb>.ts` composed via `workflows/index.ts`.

We chose durability and uniform auditability over ad-hoc handlers: retries and reconstruction come free, at the cost of boilerplate per verb.
