# 0015 — Storage, structured logs, and comms outbox sweeper

Blobs go to S3/SeaweedFS via `StorageUnit`, app logs to OTEL/Signoz via `LogsUnit`, and notifications/inbox go through the `comms` unit with a `comms.message-sweeper` outbox cron. There is deliberately no `comms.deliver` topic; delivery is a comms-internal concern.

We chose one notification path and one reminder path (calendar) to stop duplicate surfaces from emerging.
