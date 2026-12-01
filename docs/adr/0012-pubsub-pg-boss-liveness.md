# 0012 — pg-boss pubsub with lazy start and liveness check

Inter-module communication uses pg-boss via `PubSubUnit`: `publish()` auto-creates queues, `$prepareRuntime` subscribes / `$cleanup` unsubscribes, and `getUnsubscribedProducedTopics()` plus `health.check` gate liveness.

We chose Postgres-backed queues over an external broker to keep N+1-database ops simple; the trade-off is at-least-once delivery handled by idempotent workflow steps.
