import { JsonValueSchema } from "@aspen-os/platform/server";
import { z } from "zod";

import { ComplianceCategorySchema, ObligationFrequencySchema } from "#/schemas/enums";

export const CreateObligationSchema = z.object({
	autoGenerate: z.optional(z.boolean()),
	branch: z.optional(z.nullable(z.string())),
	category: ComplianceCategorySchema,
	createdBy: z.string().min(1, "createdBy is required"),
	customCron: z.optional(z.nullable(z.string())),
	defaultAssignedReviewer: z.optional(z.nullable(z.string())),
	defaultAssignedTo: z.optional(z.nullable(z.string())),
	defaultEscalationDays: z.optional(z.array(z.number())),
	defaultExpiryPolicyDays: z.optional(z.array(z.number())),
	defaultIssuingAuthority: z.optional(z.nullable(z.string())),
	defaultJurisdiction: z.optional(z.nullable(z.string())),
	defaultMetadata: z.optional(z.nullable(z.record(z.string(), JsonValueSchema))),
	documentType: z.optional(z.nullable(z.string())),
	dueDay: z.optional(z.number().int()),
	dueMonthOffset: z.optional(z.number().int()),
	endDate: z.optional(z.date()),
	expiryBased: z.optional(z.boolean()),
	expiryDurationMonths: z.optional(z.number().int()),
	frequency: ObligationFrequencySchema,
	isActive: z.optional(z.boolean()),
	name: z.string().min(1, "Obligation name is required"),
	periodBased: z.optional(z.boolean()),
	sourceEntityId: z.optional(z.nullable(z.string())),
	sourceEntityType: z.optional(z.nullable(z.string())),
	sourceModule: z.string().min(1, "sourceModule is required"),
	startDate: z.date(),
});
export type CreateObligationInput = z.infer<typeof CreateObligationSchema>;
const MUTABLE_OBLIGATION_KEYS = [
	"autoGenerate",
	"branch",
	"category",
	"customCron",
	"defaultAssignedReviewer",
	"defaultAssignedTo",
	"defaultEscalationDays",
	"defaultExpiryPolicyDays",
	"defaultIssuingAuthority",
	"defaultJurisdiction",
	"defaultMetadata",
	"documentType",
	"dueDay",
	"dueMonthOffset",
	"endDate",
	"expiryBased",
	"expiryDurationMonths",
	"frequency",
	"isActive",
	"name",
	"periodBased",
	"startDate",
] as const;
export const UpdateObligationSchema = CreateObligationSchema.pick(
	Object.fromEntries(MUTABLE_OBLIGATION_KEYS.map((k) => [k, true])) as Record<
		(typeof MUTABLE_OBLIGATION_KEYS)[number],
		true
	>,
).partial();
export type UpdateObligationInput = z.infer<typeof UpdateObligationSchema>;
export const IMMUTABLE_OBLIGATION_KEYS = [
	"createdBy",
	"sourceEntityId",
	"sourceEntityType",
	"sourceModule",
] as const;
export const ObligationFiltersSchema = z.object({
	active: z.optional(z.boolean()),
	category: z.optional(ComplianceCategorySchema),
	expiryBased: z.optional(z.boolean()),
	isActive: z.optional(z.boolean()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	sourceModule: z.optional(z.string()),
});
export type ObligationFilters = z.infer<typeof ObligationFiltersSchema>;
