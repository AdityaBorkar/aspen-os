# 0016 — DB conventions: uuidv7, timestamptz, snake_case, no FKs

Domain tables use `uuidv7()` PKs, `timestamp({ withTimezone: true })`, TS keys equal to snake_case columns (`owner_id`, never a display name inside the builder), no explicit FKs/`relations()` on domain tables (generated auth + `managed_organization` excepted), prefixed `pgEnum`s, and camelCase only at Zod/event boundaries with `?? null` on DB writes.

We chose convention over configuration so `pushSchema()` stays diffable; the cost is a learning curve for contributors expecting ORM relations.
