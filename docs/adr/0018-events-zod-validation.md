# 0018 — Domain events plus Zod-only validation

Cross-module facts are `domain.entity_verb` strings with `ENTITY_EVENTS` constants and typed `EventMap`s; all inputs are Zod (`Create/Update<Entity>Schema` + `z.infer`). Zod is the single validation library.

We chose one event shape and one validator to keep bridges (calendar↔tasks, announcement→comms) greppable; free-form topics and ad-hoc schemas are rejected.
