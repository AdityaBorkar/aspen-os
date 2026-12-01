# Notes

Sole first-class note surface. No dependencies.

## Language

**Note**:
Free-text record with personal/global `notes_access`; owner or tenant admin may mutate.
_Avoid_: Announcement, draft, file, calendar event

**Owner**:
Person (`owner_id → user`) holding a note; never a tenant or SP id.
_Avoid_: Assignee, watcher
