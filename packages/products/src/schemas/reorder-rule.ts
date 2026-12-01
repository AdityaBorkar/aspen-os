import { z } from "zod";

import { MaterialRequestTypeSchema } from "#/schemas/enums";
import { IdSchema, ListPaginationSchema } from "#/schemas/utils";

export const CreateReorderRuleSchema = z.object({
	checkInGroupId: IdSchema,
	itemId: IdSchema,
	materialRequestType: z.optional(MaterialRequestTypeSchema).default("purchase"),
	reorderLevel: z.number(),
	reorderQty: z.number(),
	requestForWarehouseId: IdSchema,
});
export type CreateReorderRuleInput = z.infer<typeof CreateReorderRuleSchema>;
export const UpdateReorderRuleSchema = z.object({
	checkInGroupId: z.optional(IdSchema),
	isDisabled: z.optional(z.boolean()),
	materialRequestType: z.optional(MaterialRequestTypeSchema),
	reorderLevel: z.optional(z.number()),
	reorderQty: z.optional(z.number()),
	requestForWarehouseId: z.optional(IdSchema),
});
export type UpdateReorderRuleInput = z.infer<typeof UpdateReorderRuleSchema>;
export const ReorderRuleFiltersSchema = z.object({
	checkInGroupId: z.optional(IdSchema),
	isDisabled: z.optional(z.boolean()),
	itemId: z.optional(IdSchema),
	materialRequestType: z.optional(MaterialRequestTypeSchema),
});
export type ReorderRuleFilters = z.infer<typeof ReorderRuleFiltersSchema>;
export const ListReorderRulesSchema = z.object({
	filters: z.optional(ReorderRuleFiltersSchema),
	...ListPaginationSchema.shape,
});
export type ListReorderRulesInput = z.infer<typeof ListReorderRulesSchema>;
export const GetByCodeSchema = z.object({
	itemCode: z.string(),
});
export type GetByCodeInput = z.infer<typeof GetByCodeSchema>;
export const GetByBarcodeSchema = z.object({
	barcode: z.string(),
});
export type GetByBarcodeInput = z.infer<typeof GetByBarcodeSchema>;
export const ListByGroupSchema = z.object({
	includeDescendants: z.optional(z.boolean()).default(true),
	itemGroupId: IdSchema,
	...ListPaginationSchema.shape,
});
export type ListByGroupInput = z.infer<typeof ListByGroupSchema>;
export const ResolveDefaultsSchema = z.object({
	itemId: IdSchema,
});
export type ResolveDefaultsInput = z.infer<typeof ResolveDefaultsSchema>;
export const AddAlternativeByCodeSchema = z.object({
	alternativeItemCode: z.string(),
	isTwoWay: z.optional(z.boolean()).default(false),
	itemCode: z.string(),
});
export type AddAlternativeByCodeInput = z.infer<typeof AddAlternativeByCodeSchema>;
export const LookupFiltersSchema = z.object({
	search: z.optional(z.string()),
});
export type LookupFilters = z.infer<typeof LookupFiltersSchema>;
export const ItemTaxFiltersSchema = z.object({
	itemId: z.optional(IdSchema),
	taxCategory: z.optional(z.nullable(z.string())),
});
export type ItemTaxFilters = z.infer<typeof ItemTaxFiltersSchema>;
