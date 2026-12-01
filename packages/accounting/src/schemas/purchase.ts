import { z } from "zod";

import { InvoiceStatusSchema, MaterialRequestTypeSchema, OrderStatusSchema } from "#/schemas/enums";
import { DocumentLineInputSchema } from "#/schemas/sales";

export const CreateMaterialRequestSchema = z.object({
	department: z.optional(z.nullable(z.string())),
	fileId: z.optional(z.nullable(z.string())),
	items: z.array(DocumentLineInputSchema).min(1, "At least one item is required"),
	requestType: z.optional(MaterialRequestTypeSchema).default("purchase"),
	requiredBy: z.optional(z.nullable(z.string())),
});
export type CreateMaterialRequestInput = z.infer<typeof CreateMaterialRequestSchema>;
export const MaterialRequestFiltersSchema = z.object({
	requestType: z.optional(MaterialRequestTypeSchema),
});
export type MaterialRequestFilters = z.infer<typeof MaterialRequestFiltersSchema>;
export const CreateRfqSchema = z.object({
	deadline: z.optional(z.nullable(z.string())),
	fileId: z.optional(z.nullable(z.string())),
	items: z.array(DocumentLineInputSchema).min(1, "At least one item is required"),
	materialRequestId: z.optional(z.nullable(z.string())),
	requiredBy: z.optional(z.nullable(z.string())),
});
export type CreateRfqInput = z.infer<typeof CreateRfqSchema>;
export const CreateSupplierQuotationSchema = z.object({
	fileId: z.optional(z.nullable(z.string())),
	items: z.array(DocumentLineInputSchema).min(1, "At least one item is required"),
	rfqId: z.optional(z.nullable(z.string())),
	supplierId: z.string().min(1, "supplierId is required"),
	taxTemplateId: z.optional(z.nullable(z.string())),
	validUntil: z.optional(z.nullable(z.string())),
});
export type CreateSupplierQuotationInput = z.infer<typeof CreateSupplierQuotationSchema>;
export const SupplierQuotationFiltersSchema = z.object({
	rfqId: z.optional(z.string()),
	supplierId: z.optional(z.string()),
});
export type SupplierQuotationFilters = z.infer<typeof SupplierQuotationFiltersSchema>;
export const CreatePurchaseOrderSchema = z.object({
	fileId: z.optional(z.nullable(z.string())),
	items: z.array(DocumentLineInputSchema).min(1, "At least one item is required"),
	materialRequestId: z.optional(z.nullable(z.string())),
	paymentTermsTemplateId: z.optional(z.nullable(z.string())),
	requiredBy: z.optional(z.nullable(z.string())),
	supplierId: z.string().min(1, "supplierId is required"),
	supplierQuotationId: z.optional(z.nullable(z.string())),
	taxTemplateId: z.optional(z.nullable(z.string())),
	termsText: z.optional(z.nullable(z.string())),
});
export type CreatePurchaseOrderInput = z.infer<typeof CreatePurchaseOrderSchema>;
export const PurchaseOrderFiltersSchema = z.object({
	status: z.optional(OrderStatusSchema),
	supplierId: z.optional(z.string()),
});
export type PurchaseOrderFilters = z.infer<typeof PurchaseOrderFiltersSchema>;
export const CreateReceiptNoteSchema = z.object({
	fileId: z.optional(z.nullable(z.string())),
	items: z.array(DocumentLineInputSchema).min(1, "At least one item is required"),
	postingDate: z.string().min(1, "postingDate is required"),
	purchaseOrderId: z.optional(z.nullable(z.string())),
	qualityNotes: z.optional(z.nullable(z.string())),
	supplierId: z.string().min(1, "supplierId is required"),
	warehouseId: z.optional(z.nullable(z.string())),
});
export type CreateReceiptNoteInput = z.infer<typeof CreateReceiptNoteSchema>;
export const ReceiptFiltersSchema = z.object({
	purchaseOrderId: z.optional(z.string()),
	supplierId: z.optional(z.string()),
});
export type ReceiptFilters = z.infer<typeof ReceiptFiltersSchema>;
export const CreatePurchaseInvoiceSchema = z.object({
	creditTo: z.optional(z.nullable(z.string())),
	dueDate: z.optional(z.nullable(z.string())),
	fileId: z.optional(z.nullable(z.string())),
	isReturn: z.optional(z.boolean()).default(false),
	items: z.array(DocumentLineInputSchema).min(1, "At least one item is required"),
	onHold: z.optional(z.boolean()).default(false),
	postingDate: z.string().min(1, "postingDate is required"),
	purchaseOrderId: z.optional(z.nullable(z.string())),
	receiptId: z.optional(z.nullable(z.string())),
	returnAgainst: z.optional(z.nullable(z.string())),
	supplierId: z.string().min(1, "supplierId is required"),
	supplierInvoiceDate: z.optional(z.nullable(z.string())),
	supplierInvoiceNo: z.optional(z.nullable(z.string())),
	taxTemplateId: z.optional(z.nullable(z.string())),
	termsText: z.optional(z.nullable(z.string())),
	updateStock: z.optional(z.boolean()).default(false),
	withholdingRate: z.optional(z.number()).default(0),
});
export type CreatePurchaseInvoiceInput = z.infer<typeof CreatePurchaseInvoiceSchema>;
export const PurchaseInvoiceFiltersSchema = z.object({
	onHoldOnly: z.optional(z.boolean()),
	overdueOnly: z.optional(z.boolean()),
	status: z.optional(InvoiceStatusSchema),
	supplierId: z.optional(z.string()),
});
export type PurchaseInvoiceFilters = z.infer<typeof PurchaseInvoiceFiltersSchema>;
