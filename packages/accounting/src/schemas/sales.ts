import { z } from "zod";

import { InvoiceStatusSchema, OrderStatusSchema, QuotationStatusSchema } from "#/schemas/enums";

export const DocumentLineInputSchema = z.object({
	discountAmount: z.optional(z.number().min(0, "Discount cannot be negative")).default(0),
	discountPercent: z
		.optional(
			z.number().min(0, "Discount cannot be negative").max(100, "Discount cannot exceed 100"),
		)
		.default(0),
	expenseAccount: z.optional(z.nullable(z.string())),
	incomeAccount: z.optional(z.nullable(z.string())),
	itemId: z.string().min(1, "itemId is required"),
	itemName: z.optional(z.nullable(z.string())),
	itemTaxTemplateId: z.optional(z.nullable(z.string())),
	qty: z.optional(z.number().gt(0, "Quantity must be positive")).default(1),
	rate: z.optional(z.number().min(0, "Rate cannot be negative")).default(0),
	uom: z.optional(z.nullable(z.string())),
	uomFactor: z.optional(z.number().gt(0, "UOM factor must be positive")).default(1),
	warehouseId: z.optional(z.nullable(z.string())),
});
export type DocumentLineInput = z.infer<typeof DocumentLineInputSchema>;
export const CreateQuotationSchema = z.object({
	fileId: z.optional(z.nullable(z.string())),
	items: z.array(DocumentLineInputSchema).min(1, "At least one item is required"),
	partyId: z.string().min(1, "partyId is required"),
	partyType: z.optional(z.string()).default("customer"),
	postingDate: z.string().min(1, "postingDate is required"),
	taxTemplateId: z.optional(z.nullable(z.string())),
	termsText: z.optional(z.nullable(z.string())),
	validUntil: z.optional(z.nullable(z.string())),
});
export type CreateQuotationInput = z.infer<typeof CreateQuotationSchema>;
export const QuotationFiltersSchema = z.object({
	partyId: z.optional(z.string()),
	status: z.optional(QuotationStatusSchema),
});
export type QuotationFilters = z.infer<typeof QuotationFiltersSchema>;
export const CreateSalesOrderSchema = z.object({
	customerId: z.string().min(1, "customerId is required"),
	customerPoDate: z.optional(z.nullable(z.string())),
	customerPoNo: z.optional(z.nullable(z.string())),
	deliveryDate: z.optional(z.nullable(z.string())),
	fileId: z.optional(z.nullable(z.string())),
	items: z.array(DocumentLineInputSchema).min(1, "At least one item is required"),
	paymentTermsTemplateId: z.optional(z.nullable(z.string())),
	quotationId: z.optional(z.nullable(z.string())),
	taxTemplateId: z.optional(z.nullable(z.string())),
	termsText: z.optional(z.nullable(z.string())),
	warehouseId: z.optional(z.nullable(z.string())),
});
export type CreateSalesOrderInput = z.infer<typeof CreateSalesOrderSchema>;
export const UpdateSalesOrderItemsSchema = z.object({
	items: z.array(DocumentLineInputSchema).min(1, "At least one item is required"),
});
export type UpdateSalesOrderItemsInput = z.infer<typeof UpdateSalesOrderItemsSchema>;
export const SalesOrderFiltersSchema = z.object({
	customerId: z.optional(z.string()),
	status: z.optional(OrderStatusSchema),
});
export type SalesOrderFilters = z.infer<typeof SalesOrderFiltersSchema>;
export const CreateDeliveryNoteSchema = z.object({
	customerId: z.string().min(1, "customerId is required"),
	fileId: z.optional(z.nullable(z.string())),
	items: z.array(DocumentLineInputSchema).min(1, "At least one item is required"),
	postingDate: z.string().min(1, "postingDate is required"),
	salesOrderId: z.optional(z.nullable(z.string())),
	warehouseId: z.optional(z.nullable(z.string())),
});
export type CreateDeliveryNoteInput = z.infer<typeof CreateDeliveryNoteSchema>;
export const DeliveryFiltersSchema = z.object({
	customerId: z.optional(z.string()),
	salesOrderId: z.optional(z.string()),
});
export type DeliveryFilters = z.infer<typeof DeliveryFiltersSchema>;
export const CreateSalesInvoiceSchema = z.object({
	customerId: z.string().min(1, "customerId is required"),
	customerPoDate: z.optional(z.nullable(z.string())),
	customerPoNo: z.optional(z.nullable(z.string())),
	deliveryId: z.optional(z.nullable(z.string())),
	dueDate: z.optional(z.nullable(z.string())),
	fileId: z.optional(z.nullable(z.string())),
	isRateAdjustment: z.optional(z.boolean()).default(false),
	isReturn: z.optional(z.boolean()).default(false),
	items: z.array(DocumentLineInputSchema).min(1, "At least one item is required"),
	paymentTermsTemplateId: z.optional(z.nullable(z.string())),
	postingDate: z.string().min(1, "postingDate is required"),
	returnAgainst: z.optional(z.nullable(z.string())),
	salesOrderId: z.optional(z.nullable(z.string())),
	taxTemplateId: z.optional(z.nullable(z.string())),
	termsText: z.optional(z.nullable(z.string())),
	updateStock: z.optional(z.boolean()).default(false),
	warehouseId: z.optional(z.nullable(z.string())),
});
export type CreateSalesInvoiceInput = z.infer<typeof CreateSalesInvoiceSchema>;
export const SalesInvoiceFiltersSchema = z.object({
	customerId: z.optional(z.string()),
	overdueOnly: z.optional(z.boolean()),
	status: z.optional(InvoiceStatusSchema),
});
export type SalesInvoiceFilters = z.infer<typeof SalesInvoiceFiltersSchema>;
