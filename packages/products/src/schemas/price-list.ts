import { z } from "zod";

import { PriceListApplicabilitySchema } from "#/schemas/enums";
import { clearable, IdSchema, ListPaginationSchema, NameSchema } from "#/schemas/utils";

export const CreatePriceListSchema = z.object({
	applicability: z.optional(PriceListApplicabilitySchema).default("both"),
	country: z.optional(z.nullable(z.string())),
	currency: z.optional(z.nullable(z.string())),
	defaultCustomerId: z.optional(z.nullable(IdSchema)),
	defaultSupplierId: z.optional(z.nullable(IdSchema)),
	isEnabled: z.optional(z.boolean()).default(true),
	name: NameSchema,
	priceNotUomDependent: z.optional(z.boolean()).default(false),
	territory: z.optional(z.nullable(z.string())),
});
export type CreatePriceListInput = z.infer<typeof CreatePriceListSchema>;
export const UpdatePriceListSchema = z.object({
	applicability: z.optional(PriceListApplicabilitySchema),
	country: clearable(z.string()),
	currency: clearable(z.string()),
	defaultCustomerId: clearable(IdSchema),
	defaultSupplierId: clearable(IdSchema),
	isEnabled: z.optional(z.boolean()),
	name: z.optional(NameSchema),
	priceNotUomDependent: z.optional(z.boolean()),
	territory: clearable(z.string()),
});
export type UpdatePriceListInput = z.infer<typeof UpdatePriceListSchema>;
export const PriceListFiltersSchema = z.object({
	applicability: z.optional(PriceListApplicabilitySchema),
	isEnabled: z.optional(z.boolean()),
	search: z.optional(z.string()),
});
export type PriceListFilters = z.infer<typeof PriceListFiltersSchema>;
export const ListPriceListsSchema = z.object({
	filters: z.optional(PriceListFiltersSchema),
	...ListPaginationSchema.shape,
});
export type ListPriceListsInput = z.infer<typeof ListPriceListsSchema>;
