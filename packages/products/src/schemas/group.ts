import { z } from "zod";

import { IdSchema, ListPaginationSchema, NameSchema } from "#/schemas/utils";

export const CreateGroupSchema = z.object({
	defaultCostCenter: z.optional(z.nullable(z.string())),
	defaultExpenseAccount: z.optional(z.nullable(z.string())),
	defaultIncomeAccount: z.optional(z.nullable(z.string())),
	defaultItemTaxTemplate: z.optional(z.nullable(z.string())),
	defaultPriceList: z.optional(z.nullable(z.string())),
	defaultSupplierId: z.optional(z.nullable(IdSchema)),
	defaultWarehouseId: z.optional(z.nullable(IdSchema)),
	isGroup: z.optional(z.boolean()).default(false),
	name: NameSchema,
	namingPrefix: z.optional(z.nullable(z.string())),
	namingSeries: z.optional(z.nullable(z.string())),
	parentId: z.optional(z.nullable(IdSchema)),
	showInWebsite: z.optional(z.boolean()).default(false),
	taxCategory: z.optional(z.nullable(z.string())),
	weightage: z.optional(z.nullable(z.number().int())),
});
export type CreateGroupInput = z.infer<typeof CreateGroupSchema>;
export const UpdateGroupSchema = z.object({
	defaultCostCenter: z.optional(z.nullable(z.string())),
	defaultExpenseAccount: z.optional(z.nullable(z.string())),
	defaultIncomeAccount: z.optional(z.nullable(z.string())),
	defaultItemTaxTemplate: z.optional(z.nullable(z.string())),
	defaultPriceList: z.optional(z.nullable(z.string())),
	defaultSupplierId: z.optional(z.nullable(IdSchema)),
	defaultWarehouseId: z.optional(z.nullable(IdSchema)),
	isDisabled: z.optional(z.boolean()),
	isGroup: z.optional(z.boolean()),
	name: z.optional(NameSchema),
	namingPrefix: z.optional(z.nullable(z.string())),
	namingSeries: z.optional(z.nullable(z.string())),
	parentId: z.optional(z.nullable(IdSchema)),
	showInWebsite: z.optional(z.boolean()),
	taxCategory: z.optional(z.nullable(z.string())),
	weightage: z.optional(z.nullable(z.number().int())),
});
export type UpdateGroupInput = z.infer<typeof UpdateGroupSchema>;
export const GroupFiltersSchema = z.object({
	isDisabled: z.optional(z.boolean()),
	isGroup: z.optional(z.boolean()),
	parentId: z.optional(z.nullable(IdSchema)),
	search: z.optional(z.string()),
});
export type GroupFilters = z.infer<typeof GroupFiltersSchema>;
export const ListGroupsSchema = z.object({
	filters: z.optional(GroupFiltersSchema),
	...ListPaginationSchema.shape,
});
export type ListGroupsInput = z.infer<typeof ListGroupsSchema>;
