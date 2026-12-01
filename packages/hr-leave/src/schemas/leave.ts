import { z } from "zod";

import {
	CompensatoryLeaveStatusSchema,
	EarnedLeaveFrequencySchema,
	LeaveAllocationStatusSchema,
	LeaveApplicationStatusSchema,
	LeaveBlockListScopeSchema,
	LeaveEncashmentStatusSchema,
} from "#/schemas/enums";
// Leave Type
export const CreateLeaveTypeSchema = z.object({
	allowNegativeBalance: z.optional(z.boolean()),
	applicableAfterWorkingDays: z.optional(z.number()),
	earnedLeaveFrequency: z.optional(EarnedLeaveFrequencySchema),
	includeHolidaysWithinLeaves: z.optional(z.boolean()),
	isCarryForward: z.optional(z.boolean()),
	isEarnedLeave: z.optional(z.boolean()),
	isLeaveWithoutPay: z.optional(z.boolean()),
	isPartiallyPaid: z.optional(z.boolean()),
	maxCarryForwardDays: z.optional(z.number()),
	maxContinuousDaysAllowed: z.optional(z.number()),
	maxDaysAllowed: z.number(),
	name: z.string().min(1, "Name is required"),
});
export type CreateLeaveTypeInput = z.infer<typeof CreateLeaveTypeSchema>;
export const UpdateLeaveTypeSchema = z.object({
	...CreateLeaveTypeSchema.partial().shape,
	isActive: z.optional(z.boolean()),
});
export type UpdateLeaveTypeInput = z.infer<typeof UpdateLeaveTypeSchema>;
// Leave Period
export const CreateLeavePeriodSchema = z.object({
	company: z.optional(z.nullable(z.string())),
	endDate: z.string().min(1, "End date is required"),
	name: z.string().min(1, "Name is required"),
	startDate: z.string().min(1, "Start date is required"),
});
export type CreateLeavePeriodInput = z.infer<typeof CreateLeavePeriodSchema>;
export const UpdateLeavePeriodSchema = z.object({
	...CreateLeavePeriodSchema.partial().shape,
	isActive: z.optional(z.boolean()),
});
export type UpdateLeavePeriodInput = z.infer<typeof UpdateLeavePeriodSchema>;
// Leave Policy
export const CreateLeavePolicySchema = z.object({
	description: z.optional(z.nullable(z.string())),
	name: z.string().min(1, "Name is required"),
});
export type CreateLeavePolicyInput = z.infer<typeof CreateLeavePolicySchema>;
export const UpdateLeavePolicySchema = z.object({
	...CreateLeavePolicySchema.partial().shape,
	isActive: z.optional(z.boolean()),
});
export type UpdateLeavePolicyInput = z.infer<typeof UpdateLeavePolicySchema>;
// Leave Policy Detail
export const CreateLeavePolicyDetailSchema = z.object({
	carryForwardDays: z.optional(z.number()),
	leavePolicyId: z.string().min(1, "Leave policy ID is required"),
	leaveType: z.string().min(1, "Leave type is required"),
	maxDays: z.number(),
});
export type CreateLeavePolicyDetailInput = z.infer<typeof CreateLeavePolicyDetailSchema>;
// Leave Policy Assignment
export const CreateLeavePolicyAssignmentSchema = z.object({
	effectiveFrom: z.string().min(1, "Effective from date is required"),
	effectiveTo: z.optional(z.string()),
	employeeId: z.string().min(1, "Employee ID is required"),
	leavePeriod: z.string().min(1, "Leave period is required"),
	leavePolicy: z.string().min(1, "Leave policy is required"),
});
export type CreateLeavePolicyAssignmentInput = z.infer<typeof CreateLeavePolicyAssignmentSchema>;
export const UpdateLeavePolicyAssignmentSchema = z.object({
	...CreateLeavePolicyAssignmentSchema.omit({ employeeId: true }).partial().shape,
	isActive: z.optional(z.boolean()),
});
export type UpdateLeavePolicyAssignmentInput = z.infer<typeof UpdateLeavePolicyAssignmentSchema>;
export const LeavePolicyAssignmentFiltersSchema = z.object({
	...CreateLeavePolicyAssignmentSchema.pick({
		employeeId: true,
		leavePeriod: true,
		leavePolicy: true,
	}).partial().shape,
});
export type LeavePolicyAssignmentFilters = z.infer<typeof LeavePolicyAssignmentFiltersSchema>;
// Leave Allocation
export const CreateLeaveAllocationSchema = z.object({
	carryForwardedDays: z.optional(z.string()),
	earnedDays: z.optional(z.string()),
	employeeId: z.string().min(1, "Employee ID is required"),
	leavePeriod: z.string().min(1, "Leave period is required"),
	leavePolicyAssignment: z.optional(z.nullable(z.string())),
	leaveType: z.string().min(1, "Leave type is required"),
	totalDays: z.string().min(1, "Total days is required"),
	usedDays: z.optional(z.string()),
});
export type CreateLeaveAllocationInput = z.infer<typeof CreateLeaveAllocationSchema>;
export const UpdateLeaveAllocationSchema = z.object({
	...CreateLeaveAllocationSchema.omit({
		employeeId: true,
		leavePeriod: true,
		leaveType: true,
	}).partial().shape,
	status: z.optional(LeaveAllocationStatusSchema),
});
export type UpdateLeaveAllocationInput = z.infer<typeof UpdateLeaveAllocationSchema>;
export const LeaveAllocationFiltersSchema = z.object({
	...CreateLeaveAllocationSchema.pick({
		employeeId: true,
		leavePeriod: true,
		leaveType: true,
	}).partial().shape,
	status: z.optional(LeaveAllocationStatusSchema),
});
export type LeaveAllocationFilters = z.infer<typeof LeaveAllocationFiltersSchema>;
// Leave Application
export const CreateLeaveApplicationSchema = z.object({
	employeeId: z.string().min(1, "Employee ID is required"),
	fromDate: z.string().min(1, "From date is required"),
	halfDayDate: z.optional(z.string()),
	isHalfDay: z.optional(z.boolean()),
	leaveAllocation: z.optional(z.nullable(z.string())),
	leaveType: z.string().min(1, "Leave type is required"),
	reason: z.optional(z.nullable(z.string())),
	toDate: z.string().min(1, "To date is required"),
	totalDays: z.string().min(1, "Total days is required"),
});
export type CreateLeaveApplicationInput = z.infer<typeof CreateLeaveApplicationSchema>;
export const UpdateLeaveApplicationSchema = CreateLeaveApplicationSchema.omit({
	employeeId: true,
}).partial();
export type UpdateLeaveApplicationInput = z.infer<typeof UpdateLeaveApplicationSchema>;
export const LeaveApplicationFiltersSchema = z.object({
	...CreateLeaveApplicationSchema.pick({ employeeId: true, leaveType: true }).partial().shape,
	status: z.optional(LeaveApplicationStatusSchema),
});
export type LeaveApplicationFilters = z.infer<typeof LeaveApplicationFiltersSchema>;
// Compensatory Leave Request
export const CreateCompensatoryLeaveSchema = z.object({
	employeeId: z.string().min(1, "Employee ID is required"),
	leaveType: z.string().min(1, "Leave type is required"),
	numberOfDays: z.optional(z.string()),
	reason: z.string().min(1, "Reason is required"),
	workDate: z.string().min(1, "Work date is required"),
});
export type CreateCompensatoryLeaveInput = z.infer<typeof CreateCompensatoryLeaveSchema>;
export const UpdateCompensatoryLeaveSchema = CreateCompensatoryLeaveSchema.omit({
	employeeId: true,
}).partial();
export type UpdateCompensatoryLeaveInput = z.infer<typeof UpdateCompensatoryLeaveSchema>;
export const CompensatoryLeaveFiltersSchema = z.object({
	...CreateCompensatoryLeaveSchema.pick({ employeeId: true }).partial().shape,
	status: z.optional(CompensatoryLeaveStatusSchema),
});
export type CompensatoryLeaveFilters = z.infer<typeof CompensatoryLeaveFiltersSchema>;
// Leave Encashment
export const CreateLeaveEncashmentSchema = z.object({
	employeeId: z.string().min(1, "Employee ID is required"),
	encashableDays: z.string().min(1, "Encashable days is required"),
	encashedDays: z.string().min(1, "Encashed days is required"),
	leavePeriod: z.string().min(1, "Leave period is required"),
	leaveType: z.string().min(1, "Leave type is required"),
});
export type CreateLeaveEncashmentInput = z.infer<typeof CreateLeaveEncashmentSchema>;
export const UpdateLeaveEncashmentSchema = z.object({
	...CreateLeaveEncashmentSchema.omit({ employeeId: true }).partial().shape,
	amount: z.optional(z.nullable(z.string())),
});
export type UpdateLeaveEncashmentInput = z.infer<typeof UpdateLeaveEncashmentSchema>;
export const LeaveEncashmentFiltersSchema = z.object({
	...CreateLeaveEncashmentSchema.pick({ employeeId: true }).partial().shape,
	status: z.optional(LeaveEncashmentStatusSchema),
});
export type LeaveEncashmentFilters = z.infer<typeof LeaveEncashmentFiltersSchema>;
// Leave Block List
export const CreateLeaveBlockListSchema = z.object({
	company: z.optional(z.nullable(z.string())),
	department: z.optional(z.nullable(z.string())),
	fromDate: z.string().min(1, "From date is required"),
	name: z.string().min(1, "Name is required"),
	reason: z.optional(z.nullable(z.string())),
	scope: LeaveBlockListScopeSchema,
	toDate: z.string().min(1, "To date is required"),
});
export type CreateLeaveBlockListInput = z.infer<typeof CreateLeaveBlockListSchema>;
export const UpdateLeaveBlockListSchema = z.object({
	...CreateLeaveBlockListSchema.partial().shape,
	isActive: z.optional(z.boolean()),
});
export type UpdateLeaveBlockListInput = z.infer<typeof UpdateLeaveBlockListSchema>;
export const LeaveBlockListFiltersSchema = z.object({
	...CreateLeaveBlockListSchema.pick({ company: true, department: true, scope: true }).partial()
		.shape,
});
export type LeaveBlockListFilters = z.infer<typeof LeaveBlockListFiltersSchema>;
// Leave Adjustment
export const CreateLeaveAdjustmentSchema = z.object({
	adjustedBy: z.string().min(1, "Adjusted by is required"),
	days: z.string().min(1, "Days is required"),
	employeeId: z.string().min(1, "Employee ID is required"),
	leavePeriod: z.optional(z.nullable(z.string())),
	leaveType: z.string().min(1, "Leave type is required"),
	reason: z.string().min(1, "Reason is required"),
});
export type CreateLeaveAdjustmentInput = z.infer<typeof CreateLeaveAdjustmentSchema>;
