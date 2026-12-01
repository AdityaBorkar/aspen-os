# Workspace

Personal tenant-scoped surface for dashboards, draft approvals, saved views, schedules. `$name="workspace"`.

## Language

**Dashboard**:
Tenant-scoped canvas of widgets.
_Avoid_: Workspace (whole product), report

**Draft**:
Approval-tracked document with submit/approve/publish/reject/trash/restore lifecycle.
_Avoid_: Note, file, announcement

**Filter View**:
Saved query scoping (`workspace:draft` style `scopeType`) with personal/global access.
_Avoid_: Report, view (generic)

**Delivery Schedule**:
Cron-like `workspace.delivery_schedule.<id>` trigger for pinned dashboards.
_Avoid_: Reminder, cron topic
