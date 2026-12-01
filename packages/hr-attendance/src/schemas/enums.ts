import { z } from "zod";

export const AttendanceStatusSchema = z.enum({
	absent: "absent",
	half_day: "half_day",
	on_leave: "on_leave",
	present: "present",
	work_from_home: "work_from_home",
});
export const CheckinLogTypeSchema = z.enum({
	in: "in",
	out: "out",
});
export const AttendanceRequestStatusSchema = z.enum({
	approved: "approved",
	pending: "pending",
	rejected: "rejected",
});
export const ShiftRequestStatusSchema = z.enum({
	approved: "approved",
	pending: "pending",
	rejected: "rejected",
});
export const ShiftAssignmentStatusSchema = z.enum({
	active: "active",
	completed: "completed",
	inactive: "inactive",
});
export const OvertimeStatusSchema = z.enum({
	approved: "approved",
	pending: "pending",
	rejected: "rejected",
});
