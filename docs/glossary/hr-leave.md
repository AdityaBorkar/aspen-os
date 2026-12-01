# HR Leave

Leave ledger and holidays. `$name="hrLeave"`.

## Language

**Leave Application**:
Employee request with submit/approve/reject/cancel lifecycle emitting `leave.application_*` events.
_Avoid_: Attendance, overtime slip

**Leave Allocation**:
Granted balance slice from a policy/period; consumed by applications and adjusted by ledger entries.
_Avoid_: Leave type, entitlement (generic)

**Leave Encashment**:
Conversion of unused leave to payout with approve/mark-paid steps.
_Avoid_: Payroll export, expense

**Holiday List**:
Dated set of holidays gating application validation and block-lists.
_Avoid_: Calendar event, shift
