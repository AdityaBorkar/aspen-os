import { z } from "zod";

import { BarcodeTypeSchema } from "#/schemas/enums";
import { IdSchema } from "#/schemas/utils";

export const AddBarcodeSchema = z.object({
	barcode: z.string(),
	barcodeType: z.optional(BarcodeTypeSchema).default("other"),
	itemId: IdSchema,
	uom: z.optional(z.nullable(z.string())),
});
export type AddBarcodeInput = z.infer<typeof AddBarcodeSchema>;
export const ListBarcodesSchema = z.object({
	itemId: z.optional(IdSchema),
});
export type ListBarcodesInput = z.infer<typeof ListBarcodesSchema>;
