# 0021 — Canonical tenancy vocabulary: tenant, organization, workspace

`Tenant` is the isolated customer scope (own database, `tenant.*` events). `Managed organization` is the control-plane companion row sharing PK with better-auth `organizations.id`. `Workspace` means only the `$name="workspace"` product module (dashboards/drafts/views/schedules), never a synonym for tenant — existing `resolve-database`/`require-tenant` comments saying otherwise are stale.

We chose to record the stale usages rather than rename now because renaming breaks the `managed_organization.id → organizations.id` FK and `tenantDbPrefix_*` discovery.
