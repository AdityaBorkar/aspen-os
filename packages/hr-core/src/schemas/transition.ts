import { z } from "zod";

import { CreateEmployeeSchema, CreateSkillMapSchema } from "#/schemas/employee";
import {
	OnboardingStatusSchema,
	PromotionStatusSchema,
	SeparationStatusSchema,
	TransferStatusSchema,
} from "#/schemas/enums";
// Employee Promotion
export const CreatePromotionSchema = z.object({
	currentDepartment: z.optional(z.nullable(z.string())),
	effectiveDate: z.string().min(1, "Effective date is required"),
	employeeId: z.string().min(1, "Employee ID is required"),
	newDepartment: z.optional(z.nullable(z.string())),
	reason: z.optional(z.nullable(z.string())),
	salaryRevision: z.optional(z.nullable(z.string())),
});
export type CreatePromotionInput = z.infer<typeof CreatePromotionSchema>;
export const UpdatePromotionSchema = CreatePromotionSchema.omit({ employeeId: true }).partial();
export type UpdatePromotionInput = z.infer<typeof UpdatePromotionSchema>;
export const PromotionFiltersSchema = z.object({
	...CreatePromotionSchema.pick({ employeeId: true }).partial().shape,
	status: z.optional(PromotionStatusSchema),
});
export type PromotionFilters = z.infer<typeof PromotionFiltersSchema>;
// Employee Transfer
export const CreateTransferSchema = z.object({
	effectiveDate: z.string().min(1, "Effective date is required"),
	employeeId: z.string().min(1, "Employee ID is required"),
	fromBranch: z.optional(z.nullable(z.string())),
	fromCompany: z.optional(z.nullable(z.string())),
	fromDepartment: z.optional(z.nullable(z.string())),
	reason: z.optional(z.nullable(z.string())),
	toBranch: z.optional(z.nullable(z.string())),
	toCompany: z.optional(z.nullable(z.string())),
	toDepartment: z.optional(z.nullable(z.string())),
});
export type CreateTransferInput = z.infer<typeof CreateTransferSchema>;
export const UpdateTransferSchema = CreateTransferSchema.omit({ employeeId: true }).partial();
export type UpdateTransferInput = z.infer<typeof UpdateTransferSchema>;
export const TransferFiltersSchema = z.object({
	...CreateTransferSchema.pick({ employeeId: true }).partial().shape,
	status: z.optional(TransferStatusSchema),
});
export type TransferFilters = z.infer<typeof TransferFiltersSchema>;
// Employee Separation
export const CreateSeparationSchema = z.object({
	employeeId: z.string().min(1, "Employee ID is required"),
	exitDate: z.string().min(1, "Exit date is required"),
	metadata: z.optional(z.nullable(z.object({}))),
	notes: z.optional(z.nullable(z.string())),
	reason: z.optional(z.nullable(z.string())),
	resignationDate: z.optional(z.string()),
});
export type CreateSeparationInput = z.infer<typeof CreateSeparationSchema>;
export const UpdateSeparationSchema = z.object({
	...CreateSeparationSchema.omit({ employeeId: true }).partial().shape,
	status: z.optional(SeparationStatusSchema),
});
export type UpdateSeparationInput = z.infer<typeof UpdateSeparationSchema>;
export const SeparationFiltersSchema = z.object({
	...CreateSeparationSchema.pick({ employeeId: true }).partial().shape,
	status: z.optional(SeparationStatusSchema),
});
export type SeparationFilters = z.infer<typeof SeparationFiltersSchema>;
// Employee Onboarding
export const CreateOnboardingSchema = z.object({
	employeeId: z.string().min(1, "Employee ID is required"),
	metadata: z.optional(z.nullable(z.object({}))),
	notes: z.optional(z.nullable(z.string())),
});
export type CreateOnboardingInput = z.infer<typeof CreateOnboardingSchema>;
export const UpdateOnboardingSchema = z.object({
	...CreateOnboardingSchema.omit({ employeeId: true }).partial().shape,
	status: z.optional(OnboardingStatusSchema),
});
export type UpdateOnboardingInput = z.infer<typeof UpdateOnboardingSchema>;
export const OnboardingFiltersSchema = z.object({
	...CreateOnboardingSchema.pick({ employeeId: true }).partial().shape,
	status: z.optional(OnboardingStatusSchema),
});
export type OnboardingFilters = z.infer<typeof OnboardingFiltersSchema>;
// Employee Onboarding — single-submit onboarding: employee record + pre-entered
// skills + onboarding transition. `employeeId` values are derived server-side
// from the freshly created employee, so callers never pass them.
export const OnboardEmployeeSchema = z.object({
	employee: CreateEmployeeSchema,
	onboarding: z.optional(z.object({ notes: z.optional(z.nullable(z.string())) })),
	skills: z.optional(z.array(CreateSkillMapSchema.omit({ employeeId: true }))),
});
export type OnboardEmployeeInput = z.infer<typeof OnboardEmployeeSchema>;
