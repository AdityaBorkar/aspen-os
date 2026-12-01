import { z } from "zod";

import { BranchIdSchema, PaginationSchema } from "#/schemas/utils";

const Id = z.string().min(1, "ID is required");
const UpsertMasterSchema = z.object({
	branchId: BranchIdSchema,
	domain: z.string().min(1, "Master domain is required"),
	key: z.string().min(1, "Key is required"),
	value: z.string(),
});
const MasterFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	domain: z.optional(z.string()),
});
const SeedPresetsSchema = z.object({
	branchId: BranchIdSchema,
	preset: z.enum([
		"masters",
		"pricelist",
		"tests",
		"facilities",
		"facility-mri",
		"facility-ct",
		"facility-xray",
		"facility-usg",
		"facility-therapy",
	]),
});
const DefineReportSchema = z.object({
	branchId: BranchIdSchema,
	collection: z.string().min(1, "Collection is required"),
	filters: z.optional(z.string()),
	name: z.string().min(1, "Report name is required"),
});
const UpdateReportSchema = z.object({
	reportId: Id,
	status: z.optional(z.enum(["draft", "published"])),
});
const ReportFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	collection: z.optional(z.string()),
});
const RunReportSchema = z.object({
	branchId: BranchIdSchema,
	limit: z.optional(z.number()),
	reportId: Id,
});
const RecordComplianceEvidenceSchema = z.object({
	attestedBy: z.optional(z.string()),
	branchId: BranchIdSchema,
	control: z.string().min(1, "Control reference is required"),
	evidencePath: z.string().min(1, "Evidence path is required"),
	framework: z.enum(["CEA", "NABH", "NABL"]),
});
const ComplianceFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	framework: z.optional(z.enum(["CEA", "NABH", "NABL"])),
});
const GrantExplorerSchema = z.object({
	branchId: BranchIdSchema,
	expiresAt: z.optional(z.string()),
	granteeId: Id,
	scope: z.string().min(1, "Scope is required"),
});
const QueryExplorerSchema = z.object({
	branchId: BranchIdSchema,
	collection: z.string().min(1, "Collection is required"),
	filters: z.optional(z.string()),
	limit: z.optional(z.number()),
	offset: z.optional(z.number()),
	sort: z.optional(z.string()),
});
const ExplorerGrantFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	granteeId: z.optional(z.string()),
});
const QueryAuditSchema = z.object({
	branchId: BranchIdSchema,
	limit: z.optional(z.number()),
});
const OperationsIdSchema = z.object({
	branchId: BranchIdSchema,
	id: Id,
});
type UpsertMasterInput = z.infer<typeof UpsertMasterSchema>;
type MasterFilters = z.infer<typeof MasterFiltersSchema>;
type SeedPresetsInput = z.infer<typeof SeedPresetsSchema>;
type DefineReportInput = z.infer<typeof DefineReportSchema>;
type UpdateReportInput = z.infer<typeof UpdateReportSchema>;
type ReportFilters = z.infer<typeof ReportFiltersSchema>;
type RunReportInput = z.infer<typeof RunReportSchema>;
type RecordComplianceEvidenceInput = z.infer<typeof RecordComplianceEvidenceSchema>;
type ComplianceFilters = z.infer<typeof ComplianceFiltersSchema>;
type GrantExplorerInput = z.infer<typeof GrantExplorerSchema>;
type QueryExplorerInput = z.infer<typeof QueryExplorerSchema>;
type ExplorerGrantFilters = z.infer<typeof ExplorerGrantFiltersSchema>;
type QueryAuditInput = z.infer<typeof QueryAuditSchema>;
type OperationsIdInput = z.infer<typeof OperationsIdSchema>;
export {
	ComplianceFiltersSchema,
	DefineReportSchema,
	ExplorerGrantFiltersSchema,
	GrantExplorerSchema,
	MasterFiltersSchema,
	OperationsIdSchema,
	QueryAuditSchema,
	QueryExplorerSchema,
	RecordComplianceEvidenceSchema,
	ReportFiltersSchema,
	RunReportSchema,
	SeedPresetsSchema,
	UpdateReportSchema,
	UpsertMasterSchema,
};
export type {
	ComplianceFilters,
	DefineReportInput,
	ExplorerGrantFilters,
	GrantExplorerInput,
	MasterFilters,
	OperationsIdInput,
	QueryAuditInput,
	QueryExplorerInput,
	RecordComplianceEvidenceInput,
	ReportFilters,
	RunReportInput,
	SeedPresetsInput,
	UpdateReportInput,
	UpsertMasterInput,
};
