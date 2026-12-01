import { z } from "zod";

import { ItemPriceStatusSchema } from "#/schemas/enums";
import { clearable, IdSchema, ListPaginationSchema } from "#/schemas/utils";
import { ITEM_PRICE_STATUS } from "#/utils/constants";

export const CreateItemPriceSchema = z.object({
	batchNo: z.optional(z.nullable(z.string())),
	customerId: z.optional(z.nullable(IdSchema)),
	itemId: IdSchema,
	leadTimeDays: z.optional(z.nullable(z.number().int())),
	minQty: z.optional(z.nullable(z.number())),
	note: z.optional(z.nullable(z.string())),
	packingUnit: z.optional(z.nullable(z.number())),
	priceListId: IdSchema,
	rate: z.number(),
	// Create allows only active|draft by design; cancel/expire go via dedicated workflows.
	status: z
		.optional(z.enum([ITEM_PRICE_STATUS.ACTIVE, ITEM_PRICE_STATUS.DRAFT]))
		.default(ITEM_PRICE_STATUS.ACTIVE),
	supplierId: z.optional(z.nullable(IdSchema)),
	// Null/absent falls back to item.default_uom in pricing-validation.ts.
	uom: z.optional(z.nullable(z.string())),
	// Null/absent defaults to today in pricing-validation.ts.
	validFrom: z.optional(z.nullable(z.date())),
	validUpto: z.optional(z.nullable(z.date())),
});
export type CreateItemPriceInput = z.infer<typeof CreateItemPriceSchema>;
// Status is intentionally omitted: cancel/expire go via dedicated workflows.
export const UpdateItemPriceSchema = z.object({
	leadTimeDays: clearable(z.number().int()),
	minQty: clearable(z.number()),
	note: clearable(z.string()),
	packingUnit: clearable(z.number()),
	rate: z.optional(z.number()),
	uom: z.optional(z.string()),
	validFrom: z.optional(z.date()),
	validUpto: clearable(z.date()),
});
export type UpdateItemPriceInput = z.infer<typeof UpdateItemPriceSchema>;
export const ItemPriceFiltersSchema = z.object({
	batchNo: z.optional(z.string()),
	customerId: z.optional(IdSchema),
	itemId: z.optional(IdSchema),
	priceListId: z.optional(IdSchema),
	status: z.optional(ItemPriceStatusSchema),
	supplierId: z.optional(IdSchema),
	uom: z.optional(z.string()),
});
export type ItemPriceFilters = z.infer<typeof ItemPriceFiltersSchema>;
export const ListItemPricesSchema = z.object({
	filters: z.optional(ItemPriceFiltersSchema),
	...ListPaginationSchema.shape,
});
export type ListItemPricesInput = z.infer<typeof ListItemPricesSchema>;
export const RateSideSchema = z.enum(["selling", "buying"]);
export type RateSide = z.infer<typeof RateSideSchema>;
export const RecordUseSchema = z.object({
	rate: z.number().min(0),
	uom: z.optional(z.nullable(z.string())),
});
export type RecordUseInput = z.infer<typeof RecordUseSchema>;
export const GetRateSchema = z.object({
	batchNo: z.optional(z.nullable(z.string())),
	customerId: z.optional(z.nullable(IdSchema)),
	itemId: IdSchema,
	priceListId: z.optional(z.nullable(IdSchema)),
	priceListName: z.optional(z.nullable(z.string())),
	qty: z.number().refine((qty) => qty > 0, "qty must be greater than 0"),
	recordUse: z.optional(RecordUseSchema),
	side: z.optional(RateSideSchema),
	supplierId: z.optional(z.nullable(IdSchema)),
	txnDate: z.optional(z.nullable(z.date())),
	uom: z.optional(z.nullable(z.string())),
});
export type GetRateInput = z.infer<typeof GetRateSchema>;
export const GetRatesForListSchema = z.object({
	priceListId: IdSchema,
	txnDate: z.optional(z.nullable(z.date())),
	...ListPaginationSchema.shape,
});
export type GetRatesForListInput = z.infer<typeof GetRatesForListSchema>;
export const GetActiveForItemSchema = z.object({
	itemId: IdSchema,
	side: z.optional(RateSideSchema),
	txnDate: z.optional(z.nullable(z.date())),
});
export type GetActiveForItemInput = z.infer<typeof GetActiveForItemSchema>;
export const GetExpiringPricesSchema = z.object({
	asOf: z.optional(z.nullable(z.date())),
	daysAhead: z.number().int().min(0),
	...ListPaginationSchema.shape,
});
export type GetExpiringPricesInput = z.infer<typeof GetExpiringPricesSchema>;
export const AssignItemPriceToPartiesSchema = z.object({
	customerIds: z.optional(z.array(IdSchema)),
	itemId: IdSchema,
	leadTimeDays: z.optional(z.nullable(z.number().int())),
	minQty: z.optional(z.nullable(z.number())),
	note: z.optional(z.nullable(z.string())),
	packingUnit: z.optional(z.nullable(z.number())),
	priceListId: IdSchema,
	rate: z.number(),
	supplierIds: z.optional(z.array(IdSchema)),
	uom: z.optional(z.nullable(z.string())),
	validFrom: z.optional(z.nullable(z.date())),
	validUpto: z.optional(z.nullable(z.date())),
});
export type AssignItemPriceToPartiesInput = z.infer<typeof AssignItemPriceToPartiesSchema>;
export const HasPriceReferencesSchema = z.object({
	itemId: IdSchema,
});
export type HasPriceReferencesInput = z.infer<typeof HasPriceReferencesSchema>;
