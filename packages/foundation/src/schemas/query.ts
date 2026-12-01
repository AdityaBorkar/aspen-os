import { JsonValueSchema } from "@aspen-os/platform/server";
import { z } from "zod";

import { QUERY_OPERATORS, QUERY_SOURCE_IDS } from "#/query/model";
import type { QueryFilterNode } from "#/query/model";
import { MasterEntityTypeSchema } from "#/schemas/enums";
import { IdSchema } from "#/schemas/utils";
/**
 * Shared faceted-query envelope (structural only). Operator sargability,
 * per-type allowlists, and rewrite hints are NOT re-implemented here —
 * `@adistack/query` (`assertSargableLeaf` / `validateFaceted`) is the
 * single semantic gate. Zod checks shape; the machine checks meaning.
 *
 * The filter-tree output is exactly `#/query/model`'s `QueryFilterNode`
 * (same member names, same literal unions), so validated inputs flow into
 * the executor without conversion.
 */
const ParamNameSchema = z
	.string()
	.regex(/^[A-Za-z][A-Za-z0-9_]*$/, "Param names must be identifiers (no leading $)");
const FilterValueSchema = z.discriminatedUnion("kind", [
	z.object({ kind: z.literal("literal"), value: JsonValueSchema }),
	z.object({ kind: z.literal("param"), name: ParamNameSchema }),
]);
const FilterConditionSchema = z.object({
	columnId: z.string().min(1, "Column is required"),
	combinator: z.enum(["and", "or"]),
	id: z.string().min(1, "Condition id is required"),
	operator: z.enum(QUERY_OPERATORS),
	value: FilterValueSchema,
});
const FilterNodeSchema: z.ZodType<QueryFilterNode> = z.discriminatedUnion("kind", [
	z.object({ condition: FilterConditionSchema, kind: z.literal("condition") }),
	z.object({
		children: z.array(z.lazy(() => FilterNodeSchema)),
		combinator: z.enum(["and", "or"]),
		id: z.string().min(1, "Group id is required"),
		kind: z.literal("group"),
	}),
	// SAFETY: FilterValue's literal variant carries JsonValue via a transform pipe;
	// zod infers the pipe output without `value`, so assert the intended model type.
	// oxlint-disable-next-line typescript/no-explicit-any
] as any);
const ParamSpecSchema = z.object({
	name: ParamNameSchema,
	required: z.boolean(),
	type: z.enum(["string", "number", "boolean", "date"]),
});
const SortOrderSchema = z.object({
	columnId: z.string().min(1, "Sort column is required"),
	direction: z.enum(["asc", "desc"]),
});
const PageSchema = z.object({
	limit: z.optional(z.number().int().min(1).max(1000)).default(50),
	offset: z.optional(z.number().int().min(0)).default(0),
});
const QueryEnvelopeEntries = {
	boundParams: z.optional(z.record(z.string(), JsonValueSchema)),
	filter: z.optional(FilterNodeSchema),
	page: z.optional(PageSchema),
	params: z.optional(z.array(ParamSpecSchema)).default([]),
	search: z.optional(z.string()),
	sort: z.optional(z.array(SortOrderSchema)),
};
export const QueryContactsSchema = z.object({
	entityId: z.optional(IdSchema),
	entityType: z.optional(MasterEntityTypeSchema),
	...QueryEnvelopeEntries,
});
export type QueryContactsInput = z.infer<typeof QueryContactsSchema>;
export const QueryAddressesSchema = z.object({
	entityId: z.optional(IdSchema),
	entityType: z.optional(MasterEntityTypeSchema),
	...QueryEnvelopeEntries,
});
export type QueryAddressesInput = z.infer<typeof QueryAddressesSchema>;
export const QueryConnectionsSchema = z.object({
	entityId: IdSchema,
	entityType: MasterEntityTypeSchema,
	...QueryEnvelopeEntries,
});
export type QueryConnectionsInput = z.infer<typeof QueryConnectionsSchema>;
export const QueryEntitiesSchema = z.object({
	...QueryEnvelopeEntries,
});
export type QueryEntitiesInput = z.infer<typeof QueryEntitiesSchema>;
export const QueryLabelsSchema = z.object({
	includeGlobal: z.optional(z.boolean()).default(true),
	scopeId: z.optional(IdSchema),
	scopeType: z.optional(z.string()),
	...QueryEnvelopeEntries,
});
export type QueryLabelsInput = z.infer<typeof QueryLabelsSchema>;
export const QueryOrgBranchesSchema = z.object({
	...QueryEnvelopeEntries,
});
export type QueryOrgBranchesInput = z.infer<typeof QueryOrgBranchesSchema>;
export const QueryPaymentMethodsSchema = z.object({
	entityId: IdSchema,
	entityType: MasterEntityTypeSchema,
	...QueryEnvelopeEntries,
});
export type QueryPaymentMethodsInput = z.infer<typeof QueryPaymentMethodsSchema>;
export const QueryUnitsOfMeasureSchema = z.object({
	...QueryEnvelopeEntries,
});
export type QueryUnitsOfMeasureInput = z.infer<typeof QueryUnitsOfMeasureSchema>;
export const DescribeQuerySchema = z.object({
	source: z.enum(QUERY_SOURCE_IDS),
});
export type DescribeQueryInput = z.infer<typeof DescribeQuerySchema>;
