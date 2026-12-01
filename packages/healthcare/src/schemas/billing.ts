import { z } from "zod";

import { InvoiceStatusAliasSchema } from "#/schemas/enums";
import { BranchIdSchema, PaginationSchema } from "#/schemas/utils";

const Id = z.string().min(1, "ID is required");
const InvoiceLineSchema = z.object({
	price: z.number().min(0),
	qty: z.number().min(1),
	serviceId: Id,
	source: z.enum(["consult", "diagnostics", "package", "pharmacy", "procedure", "stay"]),
});
const CreateInvoiceSchema = z.object({
	branchId: BranchIdSchema,
	discountPct: z.optional(z.number().min(0).max(100)),
	encounterId: z.optional(z.string()),
	gstPct: z.optional(z.number().min(0).max(100)),
	lines: z.array(InvoiceLineSchema),
	patientId: Id,
	payer: z.optional(z.string()),
});
const UpdateInvoiceSchema = z.object({
	discountPct: z.optional(z.number().min(0).max(100)),
	gstPct: z.optional(z.number().min(0).max(100)),
	invoiceId: Id,
	payer: z.optional(z.string()),
});
const InvoiceFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	patientId: z.optional(z.string()),
	// Canonical alias axis (HEALTHCARE-SPEC §3.2): accepts every legacy
	// ledger literal plus canonical issued/balanced/cancelled/entered-in-error.
	// Consumers normalize to the ledger via invoiceLedgerStatus() before
	// comparing against the status column; reads project fhir_status via
	// the forward INVOICE_STATUS_MAP.
	status: z.optional(InvoiceStatusAliasSchema),
});
const FinalizeInvoiceSchema = z.object({
	branchId: BranchIdSchema,
	invoiceId: Id,
});
const ApplyDiscountSchema = z.object({
	approver: z.optional(z.string()),
	branchId: BranchIdSchema,
	discountPct: z.number().min(0).max(100),
	invoiceId: Id,
	requestedBy: Id,
});
const CollectPaymentSchema = z.object({
	amount: z.number().min(0),
	branchId: BranchIdSchema,
	episodeId: z.optional(z.string()),
	invoiceId: Id,
	isAdvance: z.optional(z.boolean()),
	lines: z.optional(
		z.array(
			z.object({
				amount: z.number().min(0),
				mode: z.enum(["card", "cash", "cheque", "neft", "upi"]),
				ref: z.optional(z.string()),
			}),
		),
	),
	mode: z.enum(["card", "cash", "cheque", "neft", "upi"]),
	ref: z.optional(z.string()),
});
const SettleTabSchema = z.object({
	branchId: BranchIdSchema,
	episodeId: z.optional(z.string()),
	patientId: Id,
});
const CreatePackageBalanceSchema = z.object({
	branchId: BranchIdSchema,
	packageId: Id,
	patientId: Id,
	price: z.number().min(0),
	validityDays: z.optional(z.number().min(1)),
});
const UpdatePackageBalanceSchema = z.object({
	packageSaleId: Id,
	status: z.optional(z.enum(["active", "exhausted", "expired"])),
});
const PackageBalanceFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	patientId: z.optional(z.string()),
	status: z.optional(z.enum(["active", "exhausted", "expired"])),
});
const RedeemPackageSchema = z.object({
	branchId: BranchIdSchema,
	packageSaleId: Id,
	qty: z.optional(z.number().min(1)).default(1),
	serviceId: Id,
});
const RepriceInvoiceSchema = z.object({
	branchId: BranchIdSchema,
	invoiceId: Id,
	pricelistId: Id,
});
const IssueCndnSchema = z.object({
	amount: z.number().min(0),
	approver: Id,
	branchId: BranchIdSchema,
	invoiceId: Id,
	kind: z.enum(["CN", "DN"]),
	reason: z.string().min(1, "Reason is required"),
});
const CndnFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	invoiceId: z.optional(z.string()),
	kind: z.optional(z.enum(["CN", "DN"])),
});
const SettleAdvanceSchema = z.object({
	amount: z.number().min(0),
	branchId: BranchIdSchema,
	direction: z.enum(["adjust", "receive"]),
	episodeId: z.optional(z.string()),
	patientId: Id,
});
const AdvanceFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	patientId: z.optional(z.string()),
});
const DuesAgingFiltersSchema = z.object({
	asOf: z.optional(z.string()),
	branchId: BranchIdSchema,
});
const CollectionReportSchema = z.object({
	branchId: BranchIdSchema,
	desk: z.optional(z.string()),
	from: z.optional(z.string()),
	to: z.optional(z.string()),
});
const PackageLiabilitySchema = z.object({
	branchId: BranchIdSchema,
	includeExpired: z.optional(z.boolean()),
});
const GstExportFiltersSchema = z.object({
	branchId: BranchIdSchema,
	month: z.optional(z.string()),
});
const InvoiceIdSchema = z.object({
	branchId: BranchIdSchema,
	id: Id,
});
const ReceiptFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	invoiceId: z.optional(z.string()),
});
type InvoiceLine = z.infer<typeof InvoiceLineSchema>;
type CreateInvoiceInput = z.infer<typeof CreateInvoiceSchema>;
type UpdateInvoiceInput = z.infer<typeof UpdateInvoiceSchema>;
type InvoiceFilters = z.infer<typeof InvoiceFiltersSchema>;
type FinalizeInvoiceInput = z.infer<typeof FinalizeInvoiceSchema>;
type ApplyDiscountInput = z.infer<typeof ApplyDiscountSchema>;
type CollectPaymentInput = z.infer<typeof CollectPaymentSchema>;
type SettleTabInput = z.infer<typeof SettleTabSchema>;
type CreatePackageBalanceInput = z.infer<typeof CreatePackageBalanceSchema>;
type UpdatePackageBalanceInput = z.infer<typeof UpdatePackageBalanceSchema>;
type PackageBalanceFilters = z.infer<typeof PackageBalanceFiltersSchema>;
type RedeemPackageInput = z.infer<typeof RedeemPackageSchema>;
type RepriceInvoiceInput = z.infer<typeof RepriceInvoiceSchema>;
type IssueCndnInput = z.infer<typeof IssueCndnSchema>;
type CndnFilters = z.infer<typeof CndnFiltersSchema>;
type SettleAdvanceInput = z.infer<typeof SettleAdvanceSchema>;
type AdvanceFilters = z.infer<typeof AdvanceFiltersSchema>;
type DuesAgingFilters = z.infer<typeof DuesAgingFiltersSchema>;
type CollectionReportInput = z.infer<typeof CollectionReportSchema>;
type PackageLiabilityInput = z.infer<typeof PackageLiabilitySchema>;
type GstExportFilters = z.infer<typeof GstExportFiltersSchema>;
type InvoiceIdInput = z.infer<typeof InvoiceIdSchema>;
type ReceiptFilters = z.infer<typeof ReceiptFiltersSchema>;
export {
	AdvanceFiltersSchema,
	ApplyDiscountSchema,
	CndnFiltersSchema,
	CollectPaymentSchema,
	CollectionReportSchema,
	CreateInvoiceSchema,
	CreatePackageBalanceSchema,
	DuesAgingFiltersSchema,
	FinalizeInvoiceSchema,
	GstExportFiltersSchema,
	InvoiceFiltersSchema,
	InvoiceIdSchema,
	InvoiceLineSchema,
	IssueCndnSchema,
	PackageBalanceFiltersSchema,
	PackageLiabilitySchema,
	ReceiptFiltersSchema,
	RedeemPackageSchema,
	RepriceInvoiceSchema,
	SettleAdvanceSchema,
	SettleTabSchema,
	UpdateInvoiceSchema,
	UpdatePackageBalanceSchema,
};
export type {
	AdvanceFilters,
	ApplyDiscountInput,
	CndnFilters,
	CollectPaymentInput,
	CollectionReportInput,
	CreateInvoiceInput,
	CreatePackageBalanceInput,
	DuesAgingFilters,
	FinalizeInvoiceInput,
	GstExportFilters,
	InvoiceFilters,
	InvoiceIdInput,
	InvoiceLine,
	IssueCndnInput,
	PackageBalanceFilters,
	PackageLiabilityInput,
	ReceiptFilters,
	RedeemPackageInput,
	RepriceInvoiceInput,
	SettleAdvanceInput,
	SettleTabInput,
	UpdateInvoiceInput,
	UpdatePackageBalanceInput,
};
