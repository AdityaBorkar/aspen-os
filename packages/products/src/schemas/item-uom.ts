import { z } from "zod";

import { IdSchema } from "#/schemas/utils";

export const AddAlternativeSchema = z.object({
	alternativeItemId: IdSchema,
	isTwoWay: z.optional(z.boolean()).default(false),
	itemId: IdSchema,
});
export type AddAlternativeInput = z.infer<typeof AddAlternativeSchema>;
export const ListAlternativesSchema = z.object({
	itemId: IdSchema,
});
export type ListAlternativesInput = z.infer<typeof ListAlternativesSchema>;
export const AddItemUomSchema = z.object({
	conversionFactor: z.number(),
	itemId: IdSchema,
	mustBeWholeNumber: z.optional(z.boolean()).default(false),
	uom: z.string(),
});
export type AddItemUomInput = z.infer<typeof AddItemUomSchema>;
export const UpdateItemUomSchema = z.object({
	conversionFactor: z.optional(z.number()),
	mustBeWholeNumber: z.optional(z.boolean()),
	recalculate: z.optional(z.boolean()).default(false),
});
export type UpdateItemUomInput = z.infer<typeof UpdateItemUomSchema>;
export const ListItemUomsSchema = z.object({
	itemId: IdSchema,
});
export type ListItemUomsInput = z.infer<typeof ListItemUomsSchema>;
export const AddItemUomByCodeSchema = z.object({
	conversionFactor: z.number(),
	itemCode: z.string(),
	mustBeWholeNumber: z.optional(z.boolean()).default(false),
	uom: z.string(),
});
export type AddItemUomByCodeInput = z.infer<typeof AddItemUomByCodeSchema>;
