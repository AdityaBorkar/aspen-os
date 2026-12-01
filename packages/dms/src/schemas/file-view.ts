import { z } from "zod";

import { JsonValueSchema } from "#/schemas/json";

const KnownFieldSchema = z.enum([
	"class",
	"classField",
	"classId",
	"contentType",
	"createdAt",
	"expiryDate",
	"id",
	"label",
	"labels",
	"metadata",
	"name",
	"owner",
	"ownerId",
	"search",
	"size",
	"status",
	"updatedAt",
	"uploadedBy",
	"version",
]);
const FieldSchema = z.union([
	KnownFieldSchema,
	z
		.string()
		.max(255)
		.refine((val) => val.length > 0, "Condition field is required"),
]);
const KnownOperatorSchema = z.enum([
	"between",
	"contains",
	"dateAfter",
	"dateBefore",
	"eq",
	"gt",
	"gte",
	"in",
	"isEmpty",
	"isNotEmpty",
	"lt",
	"lte",
	"neq",
	"notContains",
	"notIn",
	"search",
]);
const OperatorSchema = z.union([
	KnownOperatorSchema,
	z
		.string()
		.max(64)
		.refine((val) => val.length > 0, "Condition operator is required"),
]);
const DirectionSchema = z.union([
	z.enum(["asc", "desc"]),
	z.string().refine((val) => val === "asc" || val === "desc", "Direction must be asc or desc"),
]);
// Condition/sort shapes shared by search. Filter view *persistence* moved to
// `@aspen-os/foundation` (`p.masters.filterViews`, domain "dms:file"); this file
// keeps only the shapes that `search` options and `condition-service` validate
// against — the same `{ field, operator, value }` contract masters stores.
export const FileViewConditionSchema = z.object({
	field: FieldSchema,
	operator: OperatorSchema,
	value: z.optional(JsonValueSchema),
});
export type FileViewCondition = z.infer<typeof FileViewConditionSchema>;
export const FileViewSortSchema = z.object({
	direction: DirectionSchema,
	field: FieldSchema,
});
export type FileViewSort = z.infer<typeof FileViewSortSchema>;
