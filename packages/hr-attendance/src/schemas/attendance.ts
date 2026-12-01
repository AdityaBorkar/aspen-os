import { z } from "zod";

import {
	AttendanceRequestStatusSchema,
	AttendanceStatusSchema,
	CheckinLogTypeSchema,
} from "#/schemas/enums";
// Attendance
export const CreateAttendanceSchema = z.object({
	attendanceRequest: z.optional(z.nullable(z.string())),
	checkInTime: z.optional(z.string()),
	checkOutTime: z.optional(z.string()),
	date: z.string().min(1, "Date is required"),
	earlyExit: z.optional(z.boolean()),
	earlyExitMinutes: z.optional(z.number()),
	employeeId: z.string().min(1, "Employee ID is required"),
	halfDayType: z.optional(z.nullable(z.string())),
	isHalfDay: z.optional(z.boolean()),
	lateEntry: z.optional(z.boolean()),
	lateEntryMinutes: z.optional(z.number()),
	metadata: z.optional(z.nullable(z.object({}))),
	notes: z.optional(z.nullable(z.string())),
	shift: z.optional(z.nullable(z.string())),
	status: AttendanceStatusSchema,
	workingHours: z.optional(z.nullable(z.string())),
});
export type CreateAttendanceInput = z.infer<typeof CreateAttendanceSchema>;
export const UpdateAttendanceSchema = CreateAttendanceSchema.omit({
	date: true,
	employeeId: true,
}).partial();
export type UpdateAttendanceInput = z.infer<typeof UpdateAttendanceSchema>;
export const AttendanceFiltersSchema = z.object({
	...CreateAttendanceSchema.pick({ date: true, employeeId: true, shift: true }).partial().shape,
	endDate: z.optional(z.string()),
	startDate: z.optional(z.string()),
	status: z.optional(AttendanceStatusSchema),
});
export type AttendanceFilters = z.infer<typeof AttendanceFiltersSchema>;
// Employee Checkin
export const CreateCheckinSchema = z.object({
	deviceId: z.optional(z.nullable(z.string())),
	employeeId: z.string().min(1, "Employee ID is required"),
	isOffShift: z.optional(z.boolean()),
	latitude: z.optional(z.nullable(z.string())),
	logType: CheckinLogTypeSchema,
	longitude: z.optional(z.nullable(z.string())),
	metadata: z.optional(z.nullable(z.object({}))),
	shift: z.optional(z.nullable(z.string())),
	time: z.string().min(1, "Time is required"),
});
export type CreateCheckinInput = z.infer<typeof CreateCheckinSchema>;
export const CheckinFiltersSchema = z.object({
	...CreateCheckinSchema.pick({
		deviceId: true,
		employeeId: true,
		isOffShift: true,
		logType: true,
		shift: true,
	}).partial().shape,
	endDate: z.optional(z.string()),
	startDate: z.optional(z.string()),
});
export type CheckinFilters = z.infer<typeof CheckinFiltersSchema>;
// Attendance Request
export const CreateAttendanceRequestSchema = z.object({
	employeeId: z.string().min(1, "Employee ID is required"),
	fromDate: z.string().min(1, "From date is required"),
	reason: z.string().min(1, "Reason is required"),
	toDate: z.string().min(1, "To date is required"),
});
export type CreateAttendanceRequestInput = z.infer<typeof CreateAttendanceRequestSchema>;
export const UpdateAttendanceRequestSchema = CreateAttendanceRequestSchema.omit({
	employeeId: true,
}).partial();
export type UpdateAttendanceRequestInput = z.infer<typeof UpdateAttendanceRequestSchema>;
export const AttendanceRequestFiltersSchema = z.object({
	...CreateAttendanceRequestSchema.pick({ employeeId: true }).partial().shape,
	status: z.optional(AttendanceRequestStatusSchema),
});
export type AttendanceRequestFilters = z.infer<typeof AttendanceRequestFiltersSchema>;
