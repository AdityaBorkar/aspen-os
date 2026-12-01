import { z } from "zod";

import { BranchIdSchema as DefaultBranchIdSchema, NameSchema } from "#/schemas/utils";

export const SaveCompanySchema = z.object({
	logo: z.optional(z.string()),
	name: NameSchema,
	slug: z.optional(z.string()),
});
export type SaveCompanyInput = z.infer<typeof SaveCompanySchema>;
export const CreateBranchSchema = z.object({
	address: z.optional(z.string()),
	name: NameSchema,
	orgBranchCode: z.optional(z.string()),
	subdomain: z.string().min(1, "Subdomain is required"),
});
export type CreateBranchInput = z.infer<typeof CreateBranchSchema>;
export const BranchIdSchema = z.object({
	id: z.string().min(1, "Branch ID is required"),
});
export type BranchIdInput = z.infer<typeof BranchIdSchema>;
export const UpdateBranchSchema = z.object({
	id: z.string().min(1, "Branch ID is required"),
	patch: z.object({
		address: z.optional(z.string()),
		name: z.optional(NameSchema),
		orgBranchCode: z.optional(z.string()),
		status: z.optional(z.string()),
	}),
});
export type UpdateBranchInput = z.infer<typeof UpdateBranchSchema>;
export const BranchFiltersSchema = z.object({
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	status: z.optional(z.string()),
});
export type BranchFiltersInput = z.infer<typeof BranchFiltersSchema>;
export const SaveMasterVersionSchema = z.object({
	branchId: DefaultBranchIdSchema,
	domain: z.string().min(1, "Domain is required"),
	payload: z.optional(z.string()),
	version: z.string().min(1, "Version is required"),
});
export type SaveMasterVersionInput = z.infer<typeof SaveMasterVersionSchema>;
export const MasterVersionFiltersSchema = z.object({
	branchId: z.optional(z.string()),
	domain: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
});
export type MasterVersionFiltersInput = z.infer<typeof MasterVersionFiltersSchema>;
export const SaveTemplateSchema = z.object({
	body: z.string().min(1, "Template body is required"),
	branchId: z.optional(z.string()),
	kind: z.string().min(1, "Template kind is required"),
	name: NameSchema,
});
export type SaveTemplateInput = z.infer<typeof SaveTemplateSchema>;
export const TemplateIdSchema = z.object({
	id: z.string().min(1, "Template ID is required"),
});
export type TemplateIdInput = z.infer<typeof TemplateIdSchema>;
export const TemplateFiltersSchema = z.object({
	branchId: z.optional(z.string()),
	kind: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
});
export type TemplateFiltersInput = z.infer<typeof TemplateFiltersSchema>;
export const SaveRecallRuleSchema = z.object({
	branchId: z.optional(z.string()),
	daysAfter: z.number().int(),
	message: z.string().min(1, "Recall message is required"),
	name: NameSchema,
});
export type SaveRecallRuleInput = z.infer<typeof SaveRecallRuleSchema>;
export const RecallRuleIdSchema = z.object({
	id: z.string().min(1, "Recall rule ID is required"),
});
export type RecallRuleInput = z.infer<typeof RecallRuleIdSchema>;
export const RecallRuleFiltersSchema = z.object({
	branchId: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
});
export type RecallRuleFiltersInput = z.infer<typeof RecallRuleFiltersSchema>;
export const AuditLogsQuerySchema = z.object({
	action: z.optional(z.string()),
	branchId: z.optional(z.string()),
	entityType: z.optional(z.string()),
	limit: z.optional(z.number().int()).default(100),
	offset: z.optional(z.number().int()),
});
export type AuditLogsQueryInput = z.infer<typeof AuditLogsQuerySchema>;
