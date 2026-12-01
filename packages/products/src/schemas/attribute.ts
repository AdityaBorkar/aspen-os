import { z } from "zod";

import { IdSchema, ListPaginationSchema, NameSchema } from "#/schemas/utils";

export const CreateAttributeSchema = z.object({
	isNumeric: z.optional(z.boolean()).default(false),
	name: NameSchema,
	unit: z.optional(z.nullable(z.string())),
});
export type CreateAttributeInput = z.infer<typeof CreateAttributeSchema>;
export const UpdateAttributeSchema = z.object({
	isDisabled: z.optional(z.boolean()),
	isNumeric: z.optional(z.boolean()),
	name: z.optional(NameSchema),
	unit: z.optional(z.nullable(z.string())),
});
export type UpdateAttributeInput = z.infer<typeof UpdateAttributeSchema>;
export const AttributeFiltersSchema = z.object({
	isDisabled: z.optional(z.boolean()),
	isNumeric: z.optional(z.boolean()),
	search: z.optional(z.string()),
});
export type AttributeFilters = z.infer<typeof AttributeFiltersSchema>;
export const ListAttributesSchema = z.object({
	filters: z.optional(AttributeFiltersSchema),
	...ListPaginationSchema.shape,
});
export type ListAttributesInput = z.infer<typeof ListAttributesSchema>;
export const AddAttributeValueSchema = z.object({
	attributeId: IdSchema,
	rangeHigh: z.optional(z.nullable(z.number())),
	rangeIncrement: z.optional(z.nullable(z.number())),
	rangeLow: z.optional(z.nullable(z.number())),
	sortOrder: z.optional(z.number()).default(0),
	value: z.string(),
});
export type AddAttributeValueInput = z.infer<typeof AddAttributeValueSchema>;
export const UpdateAttributeValueSchema = z.object({
	rangeHigh: z.optional(z.nullable(z.number())),
	rangeIncrement: z.optional(z.nullable(z.number())),
	rangeLow: z.optional(z.nullable(z.number())),
	sortOrder: z.optional(z.number()),
	value: z.optional(z.string()),
});
export type UpdateAttributeValueInput = z.infer<typeof UpdateAttributeValueSchema>;
export const ListAttributeValuesSchema = z.object({
	attributeId: IdSchema,
});
export type ListAttributeValuesInput = z.infer<typeof ListAttributeValuesSchema>;
export const AddTemplateAttributeSchema = z.object({
	attributeId: IdSchema,
	isRequired: z.optional(z.boolean()).default(true),
	templateItemId: IdSchema,
});
export type AddTemplateAttributeInput = z.infer<typeof AddTemplateAttributeSchema>;
export const ListTemplateAttributesSchema = z.object({
	templateItemId: IdSchema,
});
export type ListTemplateAttributesInput = z.infer<typeof ListTemplateAttributesSchema>;
