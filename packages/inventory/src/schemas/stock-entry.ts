import { z } from "zod";

import { DocStatusSchema, StockEntryPurposeSchema, ValuationMethodSchema } from "#/schemas/enums";
import {
	DateStringSchema,
	DocActionSchema,
	IdSchema,
	PaginationSchema,
	PositiveQuantitySchema,
	SerialNosSchema,
} from "#/schemas/utils";

export const StockEntryItemSchema = z.object({
	allowNegativeStock: z.optional(z.nullable(z.boolean())),
	basicRate: z.optional(z.nullable(z.number())),
	batchNo: z.optional(z.nullable(z.string())),
	conversionFactor: z
		.optional(
			z
				.number()
				.refine((value) => Number.isFinite(value) && value > 0, "Must be greater than zero"),
		)
		.default(1),
	itemId: IdSchema,
	qty: PositiveQuantitySchema,
	requiresBatch: z.optional(z.nullable(z.boolean())),
	requiresSerial: z.optional(z.nullable(z.boolean())),
	salesOrderId: z.optional(z.nullable(IdSchema)),
	salesOrderItemId: z.optional(z.nullable(IdSchema)),
	sampleQty: z
		.optional(
			z.number().refine((value) => Number.isFinite(value) && value >= 0, "Must be zero or greater"),
		)
		.default(0),
	serialNos: SerialNosSchema,
	sourceWarehouseId: z.optional(z.nullable(IdSchema)),
	targetWarehouseId: z.optional(z.nullable(IdSchema)),
	uom: z.string().min(1, "UOM is required").max(64, "Must be at most 64 characters"),
	valuationMethod: z.optional(z.nullable(ValuationMethodSchema)),
});
export type StockEntryItemInput = z.infer<typeof StockEntryItemSchema>;
export const AdditionalCostSchema = z.object({
	amount: z
		.number()
		.refine((value) => Number.isFinite(value) && value >= 0, "Must be zero or greater"),
	description: z.optional(z.nullable(z.string())),
	expenseAccount: z.string().min(1, "Expense account is required"),
});
export type AdditionalCostInput = z.infer<typeof AdditionalCostSchema>;
export const CreateStockEntrySchema = z.object({
	addToTransit: z.optional(z.boolean()).default(false),
	additionalCosts: z.optional(z.array(AdditionalCostSchema)).default([]),
	allowZeroValuation: z.optional(z.boolean()).default(false),
	applyPutawayRule: z.optional(z.boolean()).default(false),
	inspectionRequired: z.optional(z.boolean()).default(false),
	isOpening: z.optional(z.boolean()).default(false),
	items: z.array(StockEntryItemSchema).min(1, "At least one item is required"),
	partyId: z.optional(z.nullable(z.string())),
	postingDate: DateStringSchema,
	postingTime: z.optional(z.nullable(z.string())),
	purpose: StockEntryPurposeSchema,
	sourceWarehouseId: z.optional(z.nullable(IdSchema)),
	targetWarehouseId: z.optional(z.nullable(IdSchema)),
	workOrderId: z.optional(z.nullable(z.string())),
});
export type CreateStockEntryInput = z.infer<typeof CreateStockEntrySchema>;
export const UpdateStockEntrySchema = z.object({
	addToTransit: z.optional(z.boolean()),
	additionalCosts: z.optional(z.array(AdditionalCostSchema)),
	allowZeroValuation: z.optional(z.boolean()),
	applyPutawayRule: z.optional(z.boolean()),
	inspectionRequired: z.optional(z.boolean()),
	isOpening: z.optional(z.boolean()),
	items: z.optional(z.array(StockEntryItemSchema)),
	partyId: z.optional(z.nullable(z.string())),
	postingDate: z.optional(DateStringSchema),
	postingTime: z.optional(z.nullable(z.string())),
	sourceWarehouseId: z.nullish(IdSchema),
	targetWarehouseId: z.nullish(IdSchema),
	workOrderId: z.optional(z.nullable(z.string())),
});
export type UpdateStockEntryInput = z.infer<typeof UpdateStockEntrySchema>;
export const SubmitStockEntrySchema = DocActionSchema;
export type SubmitStockEntryInput = z.infer<typeof SubmitStockEntrySchema>;
export const CancelStockEntrySchema = DocActionSchema;
export type CancelStockEntryInput = z.infer<typeof CancelStockEntrySchema>;
export const StockEntryFiltersSchema = z.object({
	...PaginationSchema.shape,
	itemId: z.optional(z.nullable(IdSchema)),
	purpose: z.optional(StockEntryPurposeSchema),
	status: z.optional(DocStatusSchema),
	warehouseId: z.optional(z.nullable(IdSchema)),
});
export type StockEntryFiltersInput = z.infer<typeof StockEntryFiltersSchema>;
export const StockLedgerFiltersSchema = z.object({
	...PaginationSchema.shape,
	batchNo: z.optional(z.nullable(z.string())),
	itemId: z.optional(z.nullable(IdSchema)),
	serialNo: z.optional(z.nullable(z.string())),
	voucherId: z.optional(z.nullable(z.string())),
	warehouseId: z.optional(z.nullable(IdSchema)),
});
export type StockLedgerFiltersInput = z.infer<typeof StockLedgerFiltersSchema>;
