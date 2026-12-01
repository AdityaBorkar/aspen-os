import { z } from "zod";

import { ShiftAssignmentStatusSchema, ShiftRequestStatusSchema } from "#/schemas/enums";
// Shift Type
export const CreateShiftTypeSchema = z.object({
	allowCheckOutAfterEnd: z.optional(z.number()),
	allowOvertime: z.optional(z.boolean()),
	beginCheckInBeforeStart: z.optional(z.number()),
	determineCheckInBy: z.optional(z.nullable(z.string())),
	earlyExitGraceMinutes: z.optional(z.number()),
	enableAutoAttendance: z.optional(z.boolean()),
	enableAutoUpdateSync: z.optional(z.boolean()),
	endTime: z.string().min(1, "End time is required"),
	holidayList: z.optional(z.nullable(z.string())),
	isActive: z.optional(z.boolean()),
	lateEntryGraceMinutes: z.optional(z.number()),
	markAttendanceOnHolidays: z.optional(z.boolean()),
	name: z.string().min(1, "Name is required"),
	overtimeType: z.optional(z.nullable(z.string())),
	processAttendanceAfter: z.optional(z.string()),
	startTime: z.string().min(1, "Start time is required"),
	workingHoursCalculation: z.optional(z.nullable(z.string())),
	workingHoursThresholdForAbsent: z.optional(z.nullable(z.string())),
	workingHoursThresholdForHalfDay: z.optional(z.nullable(z.string())),
});
export type CreateShiftTypeInput = z.infer<typeof CreateShiftTypeSchema>;
export const UpdateShiftTypeSchema = CreateShiftTypeSchema.partial();
export type UpdateShiftTypeInput = z.infer<typeof UpdateShiftTypeSchema>;
// Shift Location
export const CreateShiftLocationSchema = z.object({
	isActive: z.optional(z.boolean()),
	latitude: z.string().min(1, "Latitude is required"),
	longitude: z.string().min(1, "Longitude is required"),
	name: z.string().min(1, "Name is required"),
	radius: z.optional(z.number()),
});
export type CreateShiftLocationInput = z.infer<typeof CreateShiftLocationSchema>;
export const UpdateShiftLocationSchema = CreateShiftLocationSchema.partial();
export type UpdateShiftLocationInput = z.infer<typeof UpdateShiftLocationSchema>;
// Shift Assignment
export const CreateShiftAssignmentSchema = z.object({
	employeeId: z.string().min(1, "Employee ID is required"),
	endDate: z.optional(z.string()),
	notes: z.optional(z.nullable(z.string())),
	shiftLocation: z.optional(z.nullable(z.string())),
	shiftType: z.string().min(1, "Shift type is required"),
	startDate: z.string().min(1, "Start date is required"),
});
export type CreateShiftAssignmentInput = z.infer<typeof CreateShiftAssignmentSchema>;
export const UpdateShiftAssignmentSchema = z.object({
	...CreateShiftAssignmentSchema.omit({ employeeId: true }).partial().shape,
	status: z.optional(ShiftAssignmentStatusSchema),
});
export type UpdateShiftAssignmentInput = z.infer<typeof UpdateShiftAssignmentSchema>;
export const ShiftAssignmentFiltersSchema = z.object({
	...CreateShiftAssignmentSchema.pick({
		employeeId: true,
		endDate: true,
		shiftType: true,
		startDate: true,
	}).partial().shape,
	status: z.optional(ShiftAssignmentStatusSchema),
});
export type ShiftAssignmentFilters = z.infer<typeof ShiftAssignmentFiltersSchema>;
// Shift Request
export const CreateShiftRequestSchema = z.object({
	employeeId: z.string().min(1, "Employee ID is required"),
	fromDate: z.string().min(1, "From date is required"),
	reason: z.optional(z.nullable(z.string())),
	shiftType: z.string().min(1, "Shift type is required"),
	toDate: z.optional(z.string()),
});
export type CreateShiftRequestInput = z.infer<typeof CreateShiftRequestSchema>;
export const UpdateShiftRequestSchema = CreateShiftRequestSchema.omit({
	employeeId: true,
}).partial();
export type UpdateShiftRequestInput = z.infer<typeof UpdateShiftRequestSchema>;
export const ShiftRequestFiltersSchema = z.object({
	...CreateShiftRequestSchema.pick({ employeeId: true }).partial().shape,
	status: z.optional(ShiftRequestStatusSchema),
});
export type ShiftRequestFilters = z.infer<typeof ShiftRequestFiltersSchema>;
// Shift Schedule
export const CreateShiftScheduleSchema = z.object({
	friday: z.optional(z.boolean()),
	isActive: z.optional(z.boolean()),
	monday: z.optional(z.boolean()),
	name: z.string().min(1, "Name is required"),
	saturday: z.optional(z.boolean()),
	shiftType: z.string().min(1, "Shift type is required"),
	sunday: z.optional(z.boolean()),
	thursday: z.optional(z.boolean()),
	tuesday: z.optional(z.boolean()),
	wednesday: z.optional(z.boolean()),
});
export type CreateShiftScheduleInput = z.infer<typeof CreateShiftScheduleSchema>;
export const UpdateShiftScheduleSchema = CreateShiftScheduleSchema.partial();
export type UpdateShiftScheduleInput = z.infer<typeof UpdateShiftScheduleSchema>;
// Shift Schedule Assignment
export const CreateShiftScheduleAssignmentSchema = z.object({
	employeeId: z.string().min(1, "Employee ID is required"),
	endDate: z.optional(z.string()),
	isActive: z.optional(z.boolean()),
	shiftSchedule: z.string().min(1, "Shift schedule is required"),
	startDate: z.string().min(1, "Start date is required"),
});
export type CreateShiftScheduleAssignmentInput = z.infer<
	typeof CreateShiftScheduleAssignmentSchema
>;
export const UpdateShiftScheduleAssignmentSchema = CreateShiftScheduleAssignmentSchema.omit({
	employeeId: true,
}).partial();
export type UpdateShiftScheduleAssignmentInput = z.infer<
	typeof UpdateShiftScheduleAssignmentSchema
>;
