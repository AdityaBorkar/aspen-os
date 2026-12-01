# HR Attendance

Time and attendance. `$name="hrAttendance"`.

## Language

**Shift**:
Named work-time template (`shift_type`) assigned via schedules.
_Avoid_: Schedule, roster

**Check-in**:
Single employee presence punch feeding attendance derivation.
_Avoid_: Attendance (derived day), timesheet

**Attendance**:
Derived daily presence record emitting `attendance.created`.
_Avoid_: Check-in, leave

**Overtime Slip**:
Approved extra-hours claim typed by `overtime_type`.
_Avoid_: Time entry (tasks sense), compensatory leave
