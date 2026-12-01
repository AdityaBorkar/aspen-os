import { z } from "zod";

import { WarehouseTypeSchema } from "#/schemas/enums";
import { IdSchema, PaginationSchema, WarehouseNameSchema } from "#/schemas/utils";

export const CreateWarehouseTypeSchema = z.object({
	code: z.string().min(1, "Code is required").max(64, "Must be at most 64 characters"),
	description: z.optional(z.nullable(z.string())),
	name: WarehouseNameSchema,
});
export type CreateWarehouseTypeInput = z.infer<typeof CreateWarehouseTypeSchema>;
export const UpdateWarehouseTypeSchema = z.object({
	description: z.optional(z.nullable(z.string())),
	isDisabled: z.optional(z.boolean()),
	name: z.optional(WarehouseNameSchema),
});
export type UpdateWarehouseTypeInput = z.infer<typeof UpdateWarehouseTypeSchema>;
export const WarehouseTypeFiltersSchema = z.object({
	...PaginationSchema.shape,
	includeDisabled: z.optional(z.boolean()).default(false),
});
export type WarehouseTypeFiltersInput = z.infer<typeof WarehouseTypeFiltersSchema>;
export const CreateWarehouseSchema = z.object({
	accountHead: z.optional(z.nullable(z.string())),
	addressId: z.optional(z.nullable(IdSchema)),
	contactId: z.optional(z.nullable(IdSchema)),
	isGroup: z.optional(z.boolean()).default(false),
	name: WarehouseNameSchema,
	parentId: z.optional(z.nullable(IdSchema)),
	warehouseType: z.optional(WarehouseTypeSchema).default("stock"),
});
export type CreateWarehouseInput = z.infer<typeof CreateWarehouseSchema>;
export const UpdateWarehouseSchema = z.object({
	accountHead: z.optional(z.nullable(z.string())),
	addressId: z.optional(z.nullable(IdSchema)),
	contactId: z.optional(z.nullable(IdSchema)),
	isGroup: z.optional(z.boolean()),
	name: z.optional(WarehouseNameSchema),
	parentId: z.optional(z.nullable(IdSchema)),
	warehouseType: z.optional(WarehouseTypeSchema),
});
export type UpdateWarehouseInput = z.infer<typeof UpdateWarehouseSchema>;
export const WarehouseFiltersSchema = z.object({
	...PaginationSchema.shape,
	includeDisabled: z.optional(z.boolean()).default(false),
	isGroup: z.optional(z.boolean()),
	parentId: z.optional(z.nullable(IdSchema)),
	warehouseType: z.optional(WarehouseTypeSchema),
});
export type WarehouseFiltersInput = z.infer<typeof WarehouseFiltersSchema>;
