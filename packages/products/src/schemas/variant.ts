import { z } from "zod";

import { IdSchema } from "#/schemas/utils";
import { VARIANT_SYNC_ALLOWLIST } from "#/utils/constants";

export const CreateVariantSchema = z.object({
	attributes: z
		.record(z.string().min(1), z.string().min(1))
		.refine((attributes) => Object.keys(attributes).length >= 1, "at least one attribute required"),
	itemName: z.optional(z.string()),
	manufacturerId: z.optional(z.nullable(IdSchema)),
	manufacturerPartNo: z.optional(z.nullable(z.string())),
	templateItemId: IdSchema,
});
export type CreateVariantInput = z.infer<typeof CreateVariantSchema>;
export const CreateVariantCombinationsSchema = z.object({
	attributeValues: z
		.record(z.string().min(1), z.array(z.string().min(1)))
		.refine(
			(attributeValues) => Object.keys(attributeValues).length >= 1,
			"at least one attribute required",
		),
	manufacturerId: z.optional(z.nullable(IdSchema)),
	templateItemId: IdSchema,
});
export type CreateVariantCombinationsInput = z.infer<typeof CreateVariantCombinationsSchema>;
export const SyncVariantFromTemplateSchema = z.object({
	fields: z.optional(z.array(z.enum(VARIANT_SYNC_ALLOWLIST))),
	variantId: IdSchema,
});
export type SyncVariantFromTemplateInput = z.infer<typeof SyncVariantFromTemplateSchema>;
export const ListVariantsSchema = z.object({
	includeDisabled: z.optional(z.boolean()).default(false),
	templateItemId: IdSchema,
});
export type ListVariantsInput = z.infer<typeof ListVariantsSchema>;
