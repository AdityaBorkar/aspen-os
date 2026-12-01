import { z } from "zod";

import {
	AuditActionSchema,
	AuditEntityTypeSchema,
	ComplianceCategorySchema,
} from "#/schemas/enums";

export const CreateVerificationRuleSchema = z.object({
	assignedReviewer: z.optional(z.nullable(z.string())),
	category: z.optional(z.nullable(ComplianceCategorySchema)),
	isActive: z.optional(z.boolean()),
	name: z.string().min(1, "Rule name is required"),
	priority: z.optional(z.number().int()),
	requiredReviewerRole: z.optional(z.nullable(z.string())),
	sourceModule: z.optional(z.nullable(z.string())),
});
export type CreateVerificationRuleInput = z.infer<typeof CreateVerificationRuleSchema>;
export const UpdateVerificationRuleSchema = CreateVerificationRuleSchema.pick({
	assignedReviewer: true,
	category: true,
	isActive: true,
	name: true,
	priority: true,
	requiredReviewerRole: true,
	sourceModule: true,
}).partial();
export type UpdateVerificationRuleInput = z.infer<typeof UpdateVerificationRuleSchema>;
export const AuditTrailFiltersSchema = z.object({
	action: z.optional(AuditActionSchema),
	dateFrom: z.optional(z.date()),
	dateTo: z.optional(z.date()),
	entityType: z.optional(AuditEntityTypeSchema),
	performedBy: z.optional(z.string()),
});
export type AuditTrailFilters = z.infer<typeof AuditTrailFiltersSchema>;
