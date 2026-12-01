# Glossary Map

Per-context ubiquitous language for Aspen OS. Code is authority on conflict; `Avoid` lists are banned synonyms.

## Contexts

- [Platform](./platform.md): multi-tenant kernel, 8 units, module lifecycle, tenancy primitives.
- [Masters](./masters.md): tenant master-data + shared constants (`foundation` package, `$name="masters"`).
- [Management](./management.md): control-plane orgs, tenants, service providers, membership.
- [Workspace](./workspace.md): personal dashboards, drafts approval, saved views, schedules.
- [HR Core](./hr-core.md): people, org structure, HR RBAC.
- [HR Attendance](./hr-attendance.md): shifts, check-ins, attendance, overtime.
- [HR Leave](./hr-leave.md): leave ledger, allocations, encashment, holidays.
- [Announcement](./announcement.md): org announcements, delivery via comms.
- [Healthcare](./healthcare.md): hospital core + specialty overlays (emr, diagnostics, pharmacy, inpatient).
- [Products](./products.md): item master + pricing catalog.
- [Inventory](./inventory.md): perpetual stock ledger, reservations, counts.
- [Accounting](./accounting.md): GL, AR/AP, procurement docs, assets, tax.
- [Tasks](./tasks.md): projects, tasks, status machines, time logs.
- [DMS](./dms.md): files, versioning, sharing, holds.
- [Notes](./notes.md): sole first-class note surface.
- [Calendar](./calendar.md): sole reminder/event surface, incl. task bridge.
- [Compliance](./compliance.md): obligations + document renewal tracking.
- [Stubs](./stubs.md): reserved `crm`, `fleet`, `reports` placeholders.

## Relationships

- **Management → Platform**: Management provisions tenants; Platform resolves per-tenant DB via `run(tenantId, fn)` and `"$global"` for control-plane.
- **Masters → All ERP**: `products`, `inventory`, `accounting`, `tasks`, `dms` depend on `"masters"` for contacts, addresses, UoM, labels.
- **Healthcare → Care overlays**: `emr`, `diagnostics`, `pharmacy`, `inpatient` depend on `"healthcare"` and reuse `healthcare_*` tables.
- **Announcement → Comms**: `announcement.published` is delivered by platform `comms` unit; no `comms.deliver` topic.
- **Calendar → Tasks**: task reminders live in calendar via bridge; no second `task_reminder` surface.
- **HR Core → Announcement**: `announcement` depends on `hrCore`; HR is the people source of truth.
