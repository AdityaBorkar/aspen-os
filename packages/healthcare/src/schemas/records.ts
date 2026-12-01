import { z } from "zod";

import { BranchIdSchema, PaginationSchema } from "#/schemas/utils";

const Id = z.string().min(1, "ID is required");
const AttachDocumentSchema = z.object({
	branchId: BranchIdSchema,
	dmsFileId: z.string().min(1, "dms.file id is required"),
	encounterId: z.optional(z.string()),
	fileType: z.string().min(1, "File type is required"),
	label: z.optional(z.string()),
	patientId: Id,
	uploadedBy: Id,
});
const UpdateDocumentSchema = z.object({
	docId: Id,
	label: z.optional(z.string()),
});
const DocumentFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	encounterId: z.optional(z.string()),
	patientId: z.optional(z.string()),
});
const ShareRecordSchema = z.object({
	branchId: BranchIdSchema,
	channel: z.enum(["email", "print", "whatsapp"]),
	docId: z.optional(z.string()),
	patientId: z.optional(z.string()),
	recipient: z.string().min(1, "Recipient is required"),
	recipientConfirm: z.enum(["no", "yes"]),
	sharedBy: Id,
});
const ShareLogFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	patientId: z.optional(z.string()),
});
const AppendAddendumSchema = z.object({
	authorId: Id,
	branchId: BranchIdSchema,
	encounterId: Id,
	note: z.string().min(1, "Addendum note is required"),
});
const AddendumFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	encounterId: z.optional(z.string()),
});
const AppendRegisterSchema = z.object({
	branchId: BranchIdSchema,
	certifierId: z.optional(Id),
	details: z.string().min(1, "Entry details are required"),
	encounterId: z.optional(z.string()),
	enteredBy: Id,
	occurredAt: z.optional(z.string().min(1)),
	register: z.enum(["birth", "death", "lab", "mlc", "opd", "pharmacy", "radio", "referral"]),
});
const VoidRegisterSchema = z.object({
	branchId: BranchIdSchema,
	entryId: Id,
	reason: z.string().min(1, "Void reason is required"),
	voidedBy: Id,
});
const RegisterFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	register: z.optional(z.string()),
});
const MergeRecordsSchema = z.object({
	branchId: BranchIdSchema,
	duplicateId: Id,
	mergedBy: Id,
	primaryId: Id,
});
const CheckRetentionSchema = z.object({
	branchId: BranchIdSchema,
	patientId: z.optional(z.string()),
	recordClass: z.optional(z.enum(["ipd", "mlc", "opd"])),
});
const DischargePendingFiltersSchema = z.object({
	branchId: BranchIdSchema,
	patientId: z.optional(z.string()),
	ward: z.optional(z.string()),
});
const RecentRxQuerySchema = z.object({
	branchId: BranchIdSchema,
	limit: z.optional(z.number().min(1)),
	patientId: Id,
});
const TimelineQuerySchema = z.object({
	branchId: BranchIdSchema,
	patientId: Id,
});
const FamilySummaryMultiSchema = z.object({
	branchId: BranchIdSchema,
	patientIds: z
		.array(z.string().min(1))
		.min(1, "Select at least one resident")
		.max(200, "Too many residents in one summary"),
});
const EncounterGetSchema = z.object({
	branchId: BranchIdSchema,
	encounterId: Id,
});
const SearchRecordsSchema = z.object({
	branchId: BranchIdSchema,
	// oxlint-disable eslint/id-length
	q: z.string().min(1, "Search text is required"),
	// oxlint-enable eslint/id-length
});
const IssueDischargeSchema = z.object({
	branchId: BranchIdSchema,
	encounterId: Id,
	issuedBy: Id,
	summary: z.string().min(1, "Discharge summary is required"),
});
const DischargeFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	encounterId: z.optional(z.string()),
});
const RecordsIdSchema = z.object({
	branchId: BranchIdSchema,
	id: Id,
});
type AttachDocumentInput = z.infer<typeof AttachDocumentSchema>;
type UpdateDocumentInput = z.infer<typeof UpdateDocumentSchema>;
type DocumentFilters = z.infer<typeof DocumentFiltersSchema>;
type ShareRecordInput = z.infer<typeof ShareRecordSchema>;
type ShareLogFilters = z.infer<typeof ShareLogFiltersSchema>;
type AppendAddendumInput = z.infer<typeof AppendAddendumSchema>;
type AddendumFilters = z.infer<typeof AddendumFiltersSchema>;
type AppendRegisterInput = z.infer<typeof AppendRegisterSchema>;
type VoidRegisterInput = z.infer<typeof VoidRegisterSchema>;
type RegisterFilters = z.infer<typeof RegisterFiltersSchema>;
type MergeRecordsInput = z.infer<typeof MergeRecordsSchema>;
type CheckRetentionInput = z.infer<typeof CheckRetentionSchema>;
type TimelineQueryInput = z.infer<typeof TimelineQuerySchema>;
type FamilySummaryMultiInput = z.infer<typeof FamilySummaryMultiSchema>;
type DischargePendingFilters = z.infer<typeof DischargePendingFiltersSchema>;
type RecentRxQueryInput = z.infer<typeof RecentRxQuerySchema>;
type EncounterGetInput = z.infer<typeof EncounterGetSchema>;
type SearchRecordsInput = z.infer<typeof SearchRecordsSchema>;
type IssueDischargeInput = z.infer<typeof IssueDischargeSchema>;
type DischargeFilters = z.infer<typeof DischargeFiltersSchema>;
type RecordsIdInput = z.infer<typeof RecordsIdSchema>;
export {
	AddendumFiltersSchema,
	AppendAddendumSchema,
	AppendRegisterSchema,
	AttachDocumentSchema,
	CheckRetentionSchema,
	DischargeFiltersSchema,
	DischargePendingFiltersSchema,
	DocumentFiltersSchema,
	EncounterGetSchema,
	FamilySummaryMultiSchema,
	IssueDischargeSchema,
	MergeRecordsSchema,
	RecentRxQuerySchema,
	RecordsIdSchema,
	RegisterFiltersSchema,
	SearchRecordsSchema,
	ShareLogFiltersSchema,
	ShareRecordSchema,
	TimelineQuerySchema,
	UpdateDocumentSchema,
	VoidRegisterSchema,
};
export type {
	AddendumFilters,
	AppendAddendumInput,
	AppendRegisterInput,
	AttachDocumentInput,
	CheckRetentionInput,
	DischargeFilters,
	DischargePendingFilters,
	DocumentFilters,
	EncounterGetInput,
	FamilySummaryMultiInput,
	IssueDischargeInput,
	MergeRecordsInput,
	RecentRxQueryInput,
	RecordsIdInput,
	RegisterFilters,
	SearchRecordsInput,
	ShareLogFilters,
	ShareRecordInput,
	TimelineQueryInput,
	UpdateDocumentInput,
	VoidRegisterInput,
};
