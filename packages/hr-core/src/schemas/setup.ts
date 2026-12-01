import { z } from "zod";

import { NameSchema } from "#/schemas/utils";
// HR Settings
export const UpdateHrSettingsSchema = z.object({
	allowMultipleShiftAssignments: z.optional(z.boolean()),
	autoAttendance: z.optional(z.boolean()),
	defaultHolidayList: z.optional(z.nullable(z.string())),
	employeeNamingSeries: z.optional(z.nullable(z.string())),
	expenseClaimDefault: z.optional(z.nullable(z.string())),
	geolocationTracking: z.optional(z.boolean()),
	leaveApprovalWorkflow: z.optional(z.nullable(z.string())),
	leaveWithoutPayHandling: z.optional(z.nullable(z.string())),
});
export type UpdateHrSettingsInput = z.infer<typeof UpdateHrSettingsSchema>;
// Payroll Settings
export const UpdatePayrollSettingsSchema = z.object({
	benefitsApplicationMandatory: z.optional(z.boolean()),
	fiscalYearEnd: z.optional(z.string()),
	fiscalYearStart: z.optional(z.string()),
	incomeTaxComponent: z.optional(z.nullable(z.string())),
	multiCurrencyExpenseClaims: z.optional(z.boolean()),
	payrollPeriodEnd: z.optional(z.string()),
	payrollPeriodStart: z.optional(z.string()),
	rounding: z.optional(z.nullable(z.string())),
});
export type UpdatePayrollSettingsInput = z.infer<typeof UpdatePayrollSettingsSchema>;
// Department
export const CreateDepartmentSchema = z.object({
	code: z.string().min(2, "Code must be at least 2 characters"),
	costCenter: z.optional(z.nullable(z.string())),
	headcount: z.optional(z.nullable(z.number())),
	manager: z.optional(z.nullable(z.string())),
	metadata: z.optional(z.nullable(z.object({}))),
	name: NameSchema,
	parentDepartment: z.optional(z.nullable(z.string())),
});
export type CreateDepartmentInput = z.infer<typeof CreateDepartmentSchema>;
export const UpdateDepartmentSchema = z.object({
	...CreateDepartmentSchema.partial().shape,
	isActive: z.optional(z.boolean()),
});
export type UpdateDepartmentInput = z.infer<typeof UpdateDepartmentSchema>;
// Old UpdateDepartment accepted a bare optional code while Create requires
// minLength(2); the derived schema is strictly more correct (same rule).
export const MoveDepartmentSchema = z.object({
	newParentId: z.optional(z.nullable(z.string())),
});
export type MoveDepartmentInput = z.infer<typeof MoveDepartmentSchema>;
export const SetDepartmentHeadSchema = z.object({
	employeeId: z.optional(z.nullable(z.string())),
});
export type SetDepartmentHeadInput = z.infer<typeof SetDepartmentHeadSchema>;
export const DepartmentFiltersSchema = z.object({
	isActive: z.optional(z.boolean()),
	parentDepartment: z.optional(z.string()),
});
export type DepartmentFilters = z.infer<typeof DepartmentFiltersSchema>;
