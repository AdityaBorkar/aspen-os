import { z } from "zod";

import { IdSchema, ListPaginationSchema, NameSchema } from "#/schemas/utils";

export const CreateManufacturerSchema = z.object({
	country: z.optional(z.nullable(z.string())),
	description: z.optional(z.nullable(z.string())),
	name: NameSchema,
	website: z.optional(z.nullable(z.string())),
});
export type CreateManufacturerInput = z.infer<typeof CreateManufacturerSchema>;
export const UpdateManufacturerSchema = z.object({
	country: z.optional(z.nullable(z.string())),
	description: z.optional(z.nullable(z.string())),
	isDisabled: z.optional(z.boolean()),
	name: z.optional(NameSchema),
	website: z.optional(z.nullable(z.string())),
});
export type UpdateManufacturerInput = z.infer<typeof UpdateManufacturerSchema>;
export const ManufacturerFiltersSchema = z.object({
	isDisabled: z.optional(z.boolean()),
	search: z.optional(z.string()),
});
export type ManufacturerFilters = z.infer<typeof ManufacturerFiltersSchema>;
export const ListManufacturersSchema = z.object({
	filters: z.optional(ManufacturerFiltersSchema),
	...ListPaginationSchema.shape,
});
export type ListManufacturersInput = z.infer<typeof ListManufacturersSchema>;
export const AddManufacturerPartSchema = z.object({
	itemId: IdSchema,
	manufacturerId: IdSchema,
	manufacturerPartNo: z.string(),
});
export type AddManufacturerPartInput = z.infer<typeof AddManufacturerPartSchema>;
export const ListManufacturerPartsSchema = z.object({
	itemId: z.optional(IdSchema),
	manufacturerId: z.optional(IdSchema),
});
export type ListManufacturerPartsInput = z.infer<typeof ListManufacturerPartsSchema>;
