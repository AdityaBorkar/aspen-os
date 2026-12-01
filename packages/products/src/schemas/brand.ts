import { z } from "zod";

import { IdSchema, ListPaginationSchema, NameSchema } from "#/schemas/utils";

export const CreateBrandSchema = z.object({
	description: z.optional(z.nullable(z.string())),
	imageFileId: z.optional(z.nullable(IdSchema)),
	name: NameSchema,
});
export type CreateBrandInput = z.infer<typeof CreateBrandSchema>;
export const UpdateBrandSchema = z.object({
	description: z.optional(z.nullable(z.string())),
	imageFileId: z.optional(z.nullable(IdSchema)),
	isDisabled: z.optional(z.boolean()),
	name: z.optional(NameSchema),
});
export type UpdateBrandInput = z.infer<typeof UpdateBrandSchema>;
export const BrandFiltersSchema = z.object({
	isDisabled: z.optional(z.boolean()),
	search: z.optional(z.string()),
});
export type BrandFilters = z.infer<typeof BrandFiltersSchema>;
export const ListBrandsSchema = z.object({
	filters: z.optional(BrandFiltersSchema),
	...ListPaginationSchema.shape,
});
export type ListBrandsInput = z.infer<typeof ListBrandsSchema>;
