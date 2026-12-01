import { z } from "zod";

import { NamingModeSchema } from "#/schemas/enums";
import { IdSchema } from "#/schemas/utils";
// Single owner: products owns master/UI defaults only. Stock-policy keys
// (allowNegativeStock, defaultValuationMethod, sampleRetentionWarehouseId,
// batchNamingSeries) are owned by inventory.settings.
export const UpdateSettingsSchema = z.object({
	autoInsertPriceIfMissing: z.optional(z.boolean()),
	cleanDescriptionHtml: z.optional(z.boolean()),
	defaultItemGroupId: z.optional(z.nullable(IdSchema)),
	defaultStockUom: z.optional(z.string()),
	defaultWarehouseId: z.optional(z.nullable(IdSchema)),
	itemNamingBy: z.optional(NamingModeSchema),
	limitPercent: z.optional(z.number()),
	overDeliverReceiveRole: z.optional(z.nullable(z.string())),
	serialBatchEnabled: z.optional(z.boolean()),
	showBarcodeField: z.optional(z.boolean()),
});
export type UpdateSettingsInput = z.infer<typeof UpdateSettingsSchema>;
