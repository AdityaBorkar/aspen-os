import { JsonValueSchema } from "@aspen-os/platform/server";
import { z } from "zod";

import {
	ComplianceCategorySchema,
	ExpiryPolicyChannelSchema,
	RenewalFrequencySchema,
	VerificationStatusSchema,
} from "#/schemas/enums";

const metadataSchema = z.optional(z.nullable(z.record(z.string(), JsonValueSchema)));
export const CreateComplianceDocumentSchema = z.object({
	assignedReviewer: z.optional(z.nullable(z.string())),
	assignedTo: z.optional(z.nullable(z.string())),
	attachment: z.optional(z.nullable(z.string())),
	autoRenewal: z.optional(z.boolean()),
	branch: z.optional(z.nullable(z.string())),
	category: ComplianceCategorySchema,
	connection: z.optional(z.nullable(z.string())),
	createdBy: z.string().min(1, "createdBy is required"),
	documentType: z.optional(z.nullable(z.string())),
	dueDate: z.optional(z.date()),
	effectiveDate: z.optional(z.date()),
	escalationDays: z.optional(z.array(z.number())),
	expiryDate: z.optional(z.date()),
	expiryPolicyChannel: z.optional(ExpiryPolicyChannelSchema),
	expiryPolicyDays: z.optional(z.array(z.number())),
	issueDate: z.optional(z.date()),
	issuingAuthority: z.optional(z.nullable(z.string())),
	jurisdiction: z.optional(z.nullable(z.string())),
	metadata: metadataSchema,
	name: z.string().min(1, "Document name is required"),
	notes: z.optional(z.nullable(z.string())),
	obligationId: z.optional(z.nullable(z.string())),
	periodEnd: z.optional(z.date()),
	periodStart: z.optional(z.date()),
	referenceNumber: z.optional(z.nullable(z.string())),
	renewalDate: z.optional(z.date()),
	renewalFrequency: z.optional(RenewalFrequencySchema),
	sourceEntityId: z.optional(z.nullable(z.string())),
	sourceEntityType: z.optional(z.nullable(z.string())),
	sourceModule: z.string().min(1, "sourceModule is required"),
});
export type CreateComplianceDocumentInput = z.infer<typeof CreateComplianceDocumentSchema>;
const MUTABLE_DOCUMENT_KEYS = [
	"assignedReviewer",
	"assignedTo",
	"attachment",
	"autoRenewal",
	"branch",
	"category",
	"connection",
	"documentType",
	"dueDate",
	"effectiveDate",
	"escalationDays",
	"expiryDate",
	"expiryPolicyChannel",
	"expiryPolicyDays",
	"issueDate",
	"issuingAuthority",
	"jurisdiction",
	"metadata",
	"name",
	"notes",
	"periodEnd",
	"periodStart",
	"referenceNumber",
	"renewalDate",
	"renewalFrequency",
] as const;
export const UpdateComplianceDocumentSchema = CreateComplianceDocumentSchema.pick(
	Object.fromEntries(MUTABLE_DOCUMENT_KEYS.map((k) => [k, true])) as Record<
		(typeof MUTABLE_DOCUMENT_KEYS)[number],
		true
	>,
).partial();
export type UpdateComplianceDocumentInput = z.infer<typeof UpdateComplianceDocumentSchema>;
export const IMMUTABLE_DOCUMENT_KEYS = [
	"createdBy",
	"obligationId",
	"sourceEntityId",
	"sourceEntityType",
	"sourceModule",
] as const;
export const ComplianceDocumentFiltersSchema = z.object({
	assignedReviewer: z.optional(z.string()),
	branch: z.optional(z.string()),
	category: z.optional(ComplianceCategorySchema),
	dueWithinDays: z.optional(z.number()),
	expiringWithinDays: z.optional(z.number()),
	jurisdiction: z.optional(z.string()),
	obligationId: z.optional(z.string()),
	orderBy: z.optional(
		z.union([z.literal("updatedAtDesc"), z.literal("periodStartAsc"), z.literal("expiryAsc")]),
	),
	requireCompletedAtNull: z.optional(z.boolean()),
	reviewer: z.optional(z.string()),
	sourceEntityId: z.optional(z.string()),
	sourceEntityType: z.optional(z.string()),
	sourceModule: z.optional(z.string()),
	statuses: z.optional(z.array(VerificationStatusSchema)),
	verificationStatus: z.optional(VerificationStatusSchema),
});
export type ComplianceDocumentFilters = z.infer<typeof ComplianceDocumentFiltersSchema>;
