import { z } from "zod";

import { BatchStatusSchema, SerialStatusSchema, ValuationMethodSchema } from "#/schemas/enums";
import {
	DateStringSchema,
	IdSchema,
	PaginationSchema,
	PositiveQuantitySchema,
	QuantitySchema,
} from "#/schemas/utils";

export const CreateSerialSchema = z.object({
	amcExpiryDate: z.optional(z.nullable(DateStringSchema)),
	batchNo: z.optional(z.nullable(z.string())),
	itemId: IdSchema,
	purchaseId: z.optional(z.nullable(z.string())),
	serialNo: z
		.string()
		.min(1, "Serial number is required")
		.max(255, "Must be at most 255 characters"),
	valuationRate: z.optional(z.nullable(z.number())),
	warehouseId: z.optional(z.nullable(IdSchema)),
	warrantyExpiryDate: z.optional(z.nullable(DateStringSchema)),
});
export type CreateSerialInput = z.infer<typeof CreateSerialSchema>;
export const SerialFiltersSchema = z.object({
	...PaginationSchema.shape,
	batchNo: z.optional(z.nullable(z.string())),
	itemId: z.optional(z.nullable(IdSchema)),
	status: z.optional(SerialStatusSchema),
	warehouseId: z.optional(z.nullable(IdSchema)),
});
export type SerialFiltersInput = z.infer<typeof SerialFiltersSchema>;
export const CreateBatchSchema = z.object({
	batchId: z.string().min(1, "Batch ID is required").max(255, "Must be at most 255 characters"),
	expiryDate: z.optional(z.nullable(DateStringSchema)),
	itemId: IdSchema,
	manufacturingDate: z.optional(z.nullable(DateStringSchema)),
	supplierId: z.optional(z.nullable(z.string())),
});
export type CreateBatchInput = z.infer<typeof CreateBatchSchema>;
export const UpdateBatchSchema = z.object({
	expiryDate: z.optional(z.nullable(DateStringSchema)),
	manufacturingDate: z.optional(z.nullable(DateStringSchema)),
	status: z.optional(BatchStatusSchema),
	supplierId: z.optional(z.nullable(z.string())),
});
export type UpdateBatchInput = z.infer<typeof UpdateBatchSchema>;
export const SplitBatchSchema = z.object({
	id: IdSchema,
	newBatchId: z.string().min(1, "New batch ID is required"),
	qty: z.optional(z.nullable(z.number())),
	targetWarehouseId: z.optional(z.nullable(IdSchema)),
});
export type SplitBatchInput = z.infer<typeof SplitBatchSchema>;
export const MoveBatchSchema = z.object({
	batchNo: z.string().min(1, "Batch number is required"),
	itemId: IdSchema,
	qty: QuantitySchema,
	sourceWarehouseId: IdSchema,
	targetWarehouseId: IdSchema,
});
export type MoveBatchInput = z.infer<typeof MoveBatchSchema>;
export const BatchFiltersSchema = z.object({
	...PaginationSchema.shape,
	itemId: z.optional(z.nullable(IdSchema)),
	status: z.optional(BatchStatusSchema),
});
export type BatchFiltersInput = z.infer<typeof BatchFiltersSchema>;
export const ExpiringBatchesSchema = z.object({
	daysAhead: z.optional(PositiveQuantitySchema).default(30),
});
export type ExpiringBatchesInput = z.infer<typeof ExpiringBatchesSchema>;
export const UpdateSettingSchema = z.object({
	allowEditStockUomQty: z.optional(z.boolean()),
	allowNegativeStock: z.optional(z.boolean()),
	autoReserveOnPurchase: z.optional(z.boolean()),
	batchNamingSeries: z.optional(z.nullable(z.string())),
	defaultValuationMethod: z.optional(ValuationMethodSchema),
	enableSerialBatch: z.optional(z.boolean()),
	enableStockReservation: z.optional(z.boolean()),
	freezeAllowedRole: z.optional(z.nullable(z.string())),
	freezeOlderThanDays: z.optional(z.nullable(PositiveQuantitySchema)),
	freezeUptoDate: z.optional(z.nullable(DateStringSchema)),
	sampleRetentionWarehouseId: z.optional(z.nullable(IdSchema)),
	uomRestrictToItemConversions: z.optional(z.boolean()),
});
export type UpdateSettingInput = z.infer<typeof UpdateSettingSchema>;
export const ReorderScanSchema = z.object({
	dryRun: z.optional(z.boolean()).default(false),
});
export type ReorderScanInput = z.infer<typeof ReorderScanSchema>;
