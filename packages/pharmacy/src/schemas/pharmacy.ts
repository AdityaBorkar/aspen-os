import { z } from "zod";

import {
	BatchStatusSchema,
	GrnStatusSchema,
	PoStatusSchema,
	SaleStatusSchema,
} from "#/schemas/enums";
import { BranchIdSchema, PaginationSchema } from "#/schemas/utils";

const Id = z.string().min(1, "ID is required");
const Qty = z.number().min(1, "Quantity must be positive");
const Money = z.number().min(0);
export const ItemUpsertSchema = z.object({
	branchId: BranchIdSchema,
	coldChain: z.optional(z.boolean()),
	gstPct: z.optional(z.number().min(0).max(100)),
	hsn: z.optional(z.string()),
	name: z.string().min(1, "Item name is required"),
	pack: z.string().min(1, "Pack is required"),
	referenceUomCategory: z.optional(z.string()),
	referenceUomId: z.optional(z.string()),
	reorderLevel: z.optional(z.number().min(0)),
	salt: z.string().min(1, "Salt is required"),
	schedule: z.enum(["H", "H1", "X", "OTC"]),
	strength: z.string().min(1, "Strength is required"),
});
export const BatchReceiveSchema = z.object({
	branchId: BranchIdSchema,
	expiry: z.string().min(1, "Expiry is required"),
	itemId: Id,
	location: z.optional(z.string()),
	lot: z.string().min(1, "Lot number is required"),
	mrp: Money,
	qty: Qty,
	rate: Money,
	store: z.optional(z.string()).default("main-store"),
});
export const SaleFromRxSchema = z.object({
	branchId: BranchIdSchema,
	fefoOverrideReason: z.optional(z.string()),
	items: z.array(
		z.object({
			batchId: z.optional(z.string()),
			itemId: Id,
			qty: Qty,
			substituteOf: z.optional(z.string()),
			substituteReason: z.optional(z.string()),
		}),
	),
	mode: z.enum(["cash", "upi", "card", "credit"]),
	patientId: Id,
	prescriptionId: z.optional(z.string()),
});
export const PartialCloseSchema = z.object({
	amount: Money,
	branchId: BranchIdSchema,
	mode: z.enum(["cash", "upi", "card", "cheque", "neft"]),
	saleId: Id,
});
export const ReturnSchema = z.object({
	branchId: BranchIdSchema,
	items: z.array(
		z.object({
			batchId: z.optional(z.string()),
			disposition: z.optional(z.enum(["restock", "quarantine"])),
			itemId: Id,
			qty: Qty,
		}),
	),
	originalBillId: Id,
	reason: z.string().min(1, "Return reason is required"),
});
export const PoCreateSchema = z.object({
	branchId: BranchIdSchema,
	items: z.array(
		z.object({
			itemId: Id,
			qty: Qty,
		}),
	),
	note: z.optional(z.string()),
	vendor: z.string().min(1, "Vendor is required"),
});
export const GrnVerifySchema = z.object({
	branchId: BranchIdSchema,
	damagedQty: z.optional(z.number().min(0)),
	note: z.optional(z.string()),
	poId: Id,
	received: z.array(
		z.object({
			damagedQty: z.optional(z.number().min(0)),
			itemId: Id,
			qty: z.number().min(0),
			shortQty: z.optional(z.number().min(0)),
		}),
	),
	shortQty: z.optional(z.number().min(0)),
	verifiedBy: Id,
});
export const PiBookSchema = z.object({
	amount: Money,
	branchId: BranchIdSchema,
	grnId: Id,
	gstAmount: z.optional(Money),
	invoiceNo: z.string().min(1, "Vendor invoice number is required"),
});
export const PharmacyCndnSchema = z.object({
	amount: Money,
	approver: Id,
	branchId: BranchIdSchema,
	gstAmount: z.optional(Money),
	kind: z.enum(["CN", "DN"]),
	reason: z.string().min(1, "Reason is required"),
	refId: Id,
	refType: z.enum(["po", "pi", "sale"]),
});
export const TransferSchema = z.object({
	batchId: z.optional(z.string()),
	branchId: BranchIdSchema,
	from: z.optional(z.string()).default("store"),
	itemId: Id,
	note: z.optional(z.string()),
	qty: Qty,
	to: z.enum(["ward", "daycare", "store"]),
});
export const TransferAcceptSchema = z.object({
	acceptedBy: Id,
	branchId: BranchIdSchema,
	decision: z.optional(z.enum(["accept", "reject"])).default("accept"),
	reason: z.optional(z.string()),
	transferId: Id,
});
export const ReorderSuggestSchema = z.object({
	branchId: BranchIdSchema,
	store: z.optional(z.string()),
});
export const PharmacyIdSchema = z.object({
	branchId: BranchIdSchema,
	id: Id,
});
export const ExpiryAlertQuerySchema = z.object({
	branchId: BranchIdSchema,
	store: z.optional(z.string()),
	withinDays: z.optional(z.number().min(1)).default(90),
});
export const StockLedgerQuerySchema = z.object({
	branchId: BranchIdSchema,
	itemId: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	store: z.optional(z.string()),
});
export const StockCorrectSchema = z.object({
	batchId: Id,
	branchId: BranchIdSchema,
	correctedBy: Id,
	deltaQty: z.number().int(),
	reason: z.string().min(1, "Correction reason is required"),
});
export const CreatePharmacyItemSchema = ItemUpsertSchema;
export const UpdatePharmacyItemSchema = z.object({
	gstPct: z.optional(z.number().min(0).max(100)),
	hsn: z.optional(z.nullable(z.string())),
	id: Id,
	name: z.optional(z.string().min(1)),
	reorderLevel: z.optional(z.number().min(0)),
});
export const PharmacyItemFiltersSchema = z.object({
	branchId: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	salt: z.optional(z.string()),
	schedule: z.optional(z.enum(["H", "H1", "X", "OTC"])),
});
export const CreatePharmacyBatchSchema = BatchReceiveSchema;
export const UpdatePharmacyBatchSchema = z.object({
	id: Id,
	location: z.optional(z.string()),
	qty: z.optional(z.number().min(0)),
	status: z.optional(BatchStatusSchema),
});
export const PharmacyBatchFiltersSchema = z.object({
	branchId: z.optional(z.string()),
	itemId: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	status: z.optional(BatchStatusSchema),
});
export const CreatePharmacySaleSchema = SaleFromRxSchema;
export const UpdatePharmacySaleSchema = z.object({
	id: Id,
	status: z.optional(SaleStatusSchema),
});
export const PharmacySaleFiltersSchema = z.object({
	branchId: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	patientId: z.optional(z.string()),
	status: z.optional(SaleStatusSchema),
});
export const CreatePharmacyReturnSchema = ReturnSchema;
export const UpdatePharmacyReturnSchema = z.object({
	id: Id,
	status: z.optional(z.string()),
});
export const PharmacyReturnFiltersSchema = z.object({
	branchId: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	originalBillId: z.optional(z.string()),
});
export const CreatePurchaseOrderSchema = PoCreateSchema;
export const UpdatePurchaseOrderSchema = z.object({
	id: Id,
	note: z.optional(z.nullable(z.string())),
	status: z.optional(PoStatusSchema),
	vendor: z.optional(z.string().min(1)),
});
export const PurchaseOrderFiltersSchema = z.object({
	branchId: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	status: z.optional(PoStatusSchema),
	vendor: z.optional(z.string()),
});
export const CreateGrnSchema = GrnVerifySchema;
export const UpdateGrnSchema = z.object({
	id: Id,
	status: z.optional(GrnStatusSchema),
});
export const GrnFiltersSchema = z.object({
	branchId: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	poId: z.optional(z.string()),
	status: z.optional(GrnStatusSchema),
});
export const CreatePurchaseInvoiceSchema = PiBookSchema;
export const UpdatePurchaseInvoiceSchema = z.object({
	id: Id,
	status: z.optional(z.string()),
});
export const PurchaseInvoiceFiltersSchema = z.object({
	branchId: z.optional(z.string()),
	grnId: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
});
export const CreateStockTransferSchema = TransferSchema;
export const UpdateStockTransferSchema = z.object({
	id: Id,
	note: z.optional(z.nullable(z.string())),
	status: z.optional(z.string()),
});
export const StockTransferFiltersSchema = z.object({
	branchId: z.optional(z.string()),
	itemId: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	status: z.optional(z.string()),
});
export const PharmacyItemPatchSchema = UpdatePharmacyItemSchema.partial();
export const PharmacySalePatchSchema = UpdatePharmacySaleSchema.partial();
export const PurchaseOrderPatchSchema = UpdatePurchaseOrderSchema.partial();
export { PaginationSchema };
export type PharmacyInferOutput<T extends z.ZodType> = z.infer<T>;
export type ItemUpsertInput = z.infer<typeof ItemUpsertSchema>;
export type BatchReceiveInput = z.infer<typeof BatchReceiveSchema>;
export type SaleFromRxInput = z.infer<typeof SaleFromRxSchema>;
export type PartialCloseInput = z.infer<typeof PartialCloseSchema>;
export type ReturnInput = z.infer<typeof ReturnSchema>;
export type PoCreateInput = z.infer<typeof PoCreateSchema>;
export type GrnVerifyInput = z.infer<typeof GrnVerifySchema>;
export type PiBookInput = z.infer<typeof PiBookSchema>;
export type PharmacyCndnInput = z.infer<typeof PharmacyCndnSchema>;
export type TransferInput = z.infer<typeof TransferSchema>;
export type TransferAcceptInput = z.infer<typeof TransferAcceptSchema>;
export type ReorderSuggestInput = z.infer<typeof ReorderSuggestSchema>;
export type PharmacyIdInput = z.infer<typeof PharmacyIdSchema>;
export type ExpiryAlertQueryInput = z.infer<typeof ExpiryAlertQuerySchema>;
export type StockLedgerQueryInput = z.infer<typeof StockLedgerQuerySchema>;
export type StockCorrectInput = z.infer<typeof StockCorrectSchema>;
export type CreatePharmacyItemInput = z.infer<typeof CreatePharmacyItemSchema>;
export type UpdatePharmacyItemInput = z.infer<typeof UpdatePharmacyItemSchema>;
export type PharmacyItemFilters = z.infer<typeof PharmacyItemFiltersSchema>;
export type UpdatePharmacyBatchInput = z.infer<typeof UpdatePharmacyBatchSchema>;
export type PharmacyBatchFilters = z.infer<typeof PharmacyBatchFiltersSchema>;
export type UpdatePharmacySaleInput = z.infer<typeof UpdatePharmacySaleSchema>;
export type PharmacySaleFilters = z.infer<typeof PharmacySaleFiltersSchema>;
export type UpdatePharmacyReturnInput = z.infer<typeof UpdatePharmacyReturnSchema>;
export type PharmacyReturnFilters = z.infer<typeof PharmacyReturnFiltersSchema>;
export type UpdatePurchaseOrderInput = z.infer<typeof UpdatePurchaseOrderSchema>;
export type PurchaseOrderFilters = z.infer<typeof PurchaseOrderFiltersSchema>;
export type UpdateGrnInput = z.infer<typeof UpdateGrnSchema>;
export type GrnFilters = z.infer<typeof GrnFiltersSchema>;
export type UpdatePurchaseInvoiceInput = z.infer<typeof UpdatePurchaseInvoiceSchema>;
export type PurchaseInvoiceFilters = z.infer<typeof PurchaseInvoiceFiltersSchema>;
export type UpdateStockTransferInput = z.infer<typeof UpdateStockTransferSchema>;
export type StockTransferFilters = z.infer<typeof StockTransferFiltersSchema>;
