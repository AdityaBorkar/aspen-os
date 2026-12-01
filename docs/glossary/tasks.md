# Tasks

Project and task tracking with status machines and time logs. Depends on `masters`.

## Language

**Project**:
Work container with members (`admin/member/viewer`) and scoped tasks.
_Avoid_: Tenant, workspace

**Task**:
Assignable work unit with status transitions, watchers, links, comments, attachments.
_Avoid_: Workflow, ticket (generic)

**Status Transition**:
Guarded edge between task statuses; bulk-updateable.
_Avoid_: Workflow step, project status

**Time Entry**:
Logged duration against a task for completion summaries.
_Avoid_: Check-in, overtime slip
