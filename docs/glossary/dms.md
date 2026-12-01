# DMS

Sole document-management surface. Depends on `masters`.

## Language

**File**:
Versioned blob (`dms_file`) with trash/restore lifecycle and access log.
_Avoid_: Attachment (tasks sense), note, draft

**Share Link**:
Scoped grant (share row, public link) exposing a file or folder.
_Avoid_: Assignment, announcement recipient

**Legal Hold**:
Retention lock blocking trash/delete until released.
_Avoid_: Freeze (inventory sense), archive
