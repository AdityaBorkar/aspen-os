# 0013 — oRPC for reads and health, workflows for writes

Synchronous calls use oRPC (`RpcUnit`, prefix `/api/rpc`, e.g. `health.check`); writes stay in workflows (`p.<module>.<group>.<verb>`) and never become ad-hoc procedures. Workflow inputs use Standard Schema.

We chose this split to keep reads cheap and writes durable; the cost is two idioms contributors must not mix.
