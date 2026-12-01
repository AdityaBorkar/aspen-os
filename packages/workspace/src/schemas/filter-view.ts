import { JsonValueSchema } from "@aspen-os/platform/server";
import { z } from "zod";

import { FilterViewAccessSchema, FilterViewTypeSchema } from "#/schemas/enums";
import { IdSchema, NameSchema } from "#/schemas/utils";

export const DOMAIN_REGEX = /^[a-z][a-z0-9_-]*:[a-z][a-z0-9_-]*$/;
export const FilterViewDomainSchema = z
	.string()
	.min(1, "Domain is required")
	.max(255, "Must be at most 255 characters")
	.regex(DOMAIN_REGEX, "Domain must follow the <module>:<entity> convention (e.g. tasks:task)");
const FieldSchema = z
	.string()
	.max(255)
	.refine((val) => val.length > 0, "Condition field is required");
const OperatorSchema = z
	.string()
	.max(64)
	.refine((val) => val.length > 0, "Condition operator is required");
const DirectionSchema = z
	.string()
	.refine((val) => val === "asc" || val === "desc", "Direction must be asc or desc");
export const FilterViewConditionSchema = z.object({
	field: FieldSchema,
	operator: OperatorSchema,
	value: z.optional(JsonValueSchema),
});
export type FilterViewCondition = z.infer<typeof FilterViewConditionSchema>;
export const FilterViewSortSchema = z.object({
	direction: DirectionSchema,
	field: FieldSchema,
});
export type FilterViewSort = z.infer<typeof FilterViewSortSchema>;
export const CreateFilterViewSchema = z.object({
	access: z.optional(FilterViewAccessSchema).default("personal"),
	conditions: z.optional(z.array(FilterViewConditionSchema)).default([]),
	domain: FilterViewDomainSchema,
	groupBy: z.optional(z.nullable(z.string())),
	isDefault: z.optional(z.boolean()).default(false),
	metadata: z.optional(z.record(z.string(), JsonValueSchema)),
	name: NameSchema,
	ownerId: z.optional(z.string()),
	projectId: z.optional(z.nullable(IdSchema)),
	sort: z.optional(z.array(FilterViewSortSchema)).default([]),
	viewType: z.optional(FilterViewTypeSchema).default("list"),
});
export type CreateFilterViewInput = z.infer<typeof CreateFilterViewSchema>;
export const UpdateFilterViewSchema = z.object({
	access: z.optional(FilterViewAccessSchema),
	conditions: z.optional(z.array(FilterViewConditionSchema)),
	domain: z.optional(FilterViewDomainSchema),
	groupBy: z.optional(z.nullable(z.string())),
	isDefault: z.optional(z.boolean()),
	metadata: z.optional(z.record(z.string(), JsonValueSchema)),
	name: z.optional(NameSchema),
	sort: z.optional(z.array(FilterViewSortSchema)),
	viewType: z.optional(FilterViewTypeSchema),
});
export type UpdateFilterViewInput = z.infer<typeof UpdateFilterViewSchema>;
export const FilterViewFiltersSchema = z.object({
	access: z.optional(FilterViewAccessSchema),
	domain: z.optional(z.string()),
	isDefault: z.optional(z.boolean()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	projectId: z.optional(z.nullable(z.string())),
	search: z.optional(z.string()),
	viewType: z.optional(FilterViewTypeSchema),
});
export type FilterViewFilters = z.infer<typeof FilterViewFiltersSchema>;
export const GetDefaultFilterViewSchema = z.object({
	domain: z.optional(FilterViewDomainSchema),
	ownerId: IdSchema,
	projectId: z.optional(z.nullable(IdSchema)),
});
export type GetDefaultFilterViewInput = z.infer<typeof GetDefaultFilterViewSchema>;
