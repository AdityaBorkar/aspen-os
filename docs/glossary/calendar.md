# Calendar

Sole reminder and event surface, including the task-reminder bridge. No dependencies.

## Language

**Calendar Event**:
Scheduled occurrence with attendees and cancel lifecycle; emits `calendar.event_created/cancelled`.
_Avoid_: Appointment (healthcare sense), task, announcement

**Reminder**:
Due-able nudge attached to an event; processed via `process-pending`, surfaced via `get-pending`.
_Avoid_: Notification (comms sense), delivery schedule

**Attendee**:
Invited participant added/removed from an event.
_Avoid_: Recipient (announcement sense), assignee
