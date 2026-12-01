import { z } from "zod";

import { OvertimeStatusSchema } from "#/schemas/enums";
// Overtime Type
export const CreateOvertimeTypeSchema = z.object({
	amountCalculation: z.optional(z.string()),
	description: z.optional(z.nullable(z.string())),
	fixedHourlyRate: z.optional(z.nullable(z.string())),
	holidayMultiplier: z.optional(z.string()),
	maxOvertimeHoursPerDay: z.optional(z.nullable(z.string())),
	name: z.string().min(1, "Name is required"),
	overtimeSalaryComponent: z.optional(z.nullable(z.string())),
	standardMultiplier: z.optional(z.string()),
	weekendMultiplier: z.optional(z.string()),
});
export type CreateOvertimeTypeInput = z.infer<typeof CreateOvertimeTypeSchema>;
export const UpdateOvertimeTypeSchema = z.object({
	...CreateOvertimeTypeSchema.partial().shape,
	isActive: z.optional(z.boolean()),
});
export type UpdateOvertimeTypeInput = z.infer<typeof UpdateOvertimeTypeSchema>;
// Overtime Slip
export const CreateOvertimeSlipSchema = z.object({
	employeeId: z.string().min(1, "Employee ID is required"),
	fromDate: z.string().min(1, "From date is required"),
	holidayHours: z.optional(z.string()),
	metadata: z.optional(z.nullable(z.object({}))),
	notes: z.optional(z.nullable(z.string())),
	overtimeType: z.string().min(1, "Overtime type is required"),
	standardHours: z.optional(z.string()),
	toDate: z.string().min(1, "To date is required"),
	totalOvertimeHours: z.string().min(1, "Total overtime hours is required"),
	weekendHours: z.optional(z.string()),
});
export type CreateOvertimeSlipInput = z.infer<typeof CreateOvertimeSlipSchema>;
export const UpdateOvertimeSlipSchema = z.object({
	...CreateOvertimeSlipSchema.omit({ employeeId: true }).partial().shape,
	amount: z.optional(z.nullable(z.string())),
});
export type UpdateOvertimeSlipInput = z.infer<typeof UpdateOvertimeSlipSchema>;
export const OvertimeSlipFiltersSchema = z.object({
	...CreateOvertimeSlipSchema.pick({ employeeId: true, overtimeType: true }).partial().shape,
	status: z.optional(OvertimeStatusSchema),
});
export type OvertimeSlipFilters = z.infer<typeof OvertimeSlipFiltersSchema>;
