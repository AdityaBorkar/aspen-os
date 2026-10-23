import { QUERY_OPERATORS, QUERY_SOURCE_IDS } from "#/query/model";
import type { QueryFilterNode } from "#/query/model";
import { MasterEntityTypeSchema } from "#/schemas/enums";
import { IdSchema } from "#/schemas/utils";

import { JsonValueSchema } from "@aspen-os/platform/server";
import {
  array,
  boolean,
  integer,
  lazy,
  literal,
  maxValue,
  minLength,
  minValue,
  number,
  object,
  optional,
  picklist,
  pipe,
  record,
  regex,
  string,
  variant,
} from "valibot";
import type { GenericSchema, InferOutput } from "valibot";

/**
 * Shared faceted-query envelope (structural only). Operator sargability,
 * per-type allowlists, and rewrite hints are NOT re-implemented here —
 * `@adistack/query` (`assertSargableLeaf` / `validateFaceted`) is the
 * single semantic gate. Valibot checks shape; the machine checks meaning.
 *
 * The filter-tree output is exactly `#/query/model`'s `QueryFilterNode`
 * (same member names, same literal unions), so validated inputs flow into
 * the executor without conversion.
 */

const ParamNameSchema = pipe(
  string(),
  regex(/^[A-Za-z][A-Za-z0-9_]*$/, "Param names must be identifiers (no leading $)"),
);

const FilterValueSchema = variant("kind", [
  object({ kind: literal("literal"), value: JsonValueSchema }),
  object({ kind: literal("param"), name: ParamNameSchema }),
]);

const FilterConditionSchema = object({
  columnId: pipe(string(), minLength(1, "Column is required")),
  combinator: picklist(["and", "or"]),
  id: pipe(string(), minLength(1, "Condition id is required")),
  operator: picklist(QUERY_OPERATORS),
  value: FilterValueSchema,
});

const FilterNodeSchema: GenericSchema<QueryFilterNode> = variant("kind", [
  object({ condition: FilterConditionSchema, kind: literal("condition") }),
  object({
    children: array(lazy(() => FilterNodeSchema)),
    combinator: picklist(["and", "or"]),
    id: pipe(string(), minLength(1, "Group id is required")),
    kind: literal("group"),
  }),
]);

const ParamSpecSchema = object({
  name: ParamNameSchema,
  required: boolean(),
  type: picklist(["string", "number", "boolean", "date"]),
});

const SortOrderSchema = object({
  columnId: pipe(string(), minLength(1, "Sort column is required")),
  direction: picklist(["asc", "desc"]),
});

const PageSchema = object({
  limit: optional(pipe(number(), integer(), minValue(1), maxValue(1000)), 50),
  offset: optional(pipe(number(), integer(), minValue(0)), 0),
});

const QueryEnvelopeEntries = {
  boundParams: optional(record(string(), JsonValueSchema)),
  filter: optional(FilterNodeSchema),
  page: optional(PageSchema),
  params: optional(array(ParamSpecSchema), []),
  search: optional(string()),
  sort: optional(array(SortOrderSchema)),
};

export const QueryContactsSchema = object({
  entityId: optional(IdSchema),
  entityType: optional(MasterEntityTypeSchema),
  ...QueryEnvelopeEntries,
});

export type QueryContactsInput = InferOutput<typeof QueryContactsSchema>;

export const QueryAddressesSchema = object({
  entityId: optional(IdSchema),
  entityType: optional(MasterEntityTypeSchema),
  ...QueryEnvelopeEntries,
});

export type QueryAddressesInput = InferOutput<typeof QueryAddressesSchema>;

export const QueryConnectionsSchema = object({
  entityId: IdSchema,
  entityType: MasterEntityTypeSchema,
  ...QueryEnvelopeEntries,
});

export type QueryConnectionsInput = InferOutput<typeof QueryConnectionsSchema>;

export const QueryEntitiesSchema = object({
  ...QueryEnvelopeEntries,
});

export type QueryEntitiesInput = InferOutput<typeof QueryEntitiesSchema>;

export const QueryLabelsSchema = object({
  includeGlobal: optional(boolean(), true),
  scopeId: optional(IdSchema),
  scopeType: optional(string()),
  ...QueryEnvelopeEntries,
});

export type QueryLabelsInput = InferOutput<typeof QueryLabelsSchema>;

export const QueryOrgBranchesSchema = object({
  ...QueryEnvelopeEntries,
});

export type QueryOrgBranchesInput = InferOutput<typeof QueryOrgBranchesSchema>;

export const QueryPaymentMethodsSchema = object({
  entityId: IdSchema,
  entityType: MasterEntityTypeSchema,
  ...QueryEnvelopeEntries,
});

export type QueryPaymentMethodsInput = InferOutput<typeof QueryPaymentMethodsSchema>;

export const QueryUnitsOfMeasureSchema = object({
  ...QueryEnvelopeEntries,
});

export type QueryUnitsOfMeasureInput = InferOutput<typeof QueryUnitsOfMeasureSchema>;

export const DescribeQuerySchema = object({
  source: picklist(QUERY_SOURCE_IDS),
});

export type DescribeQueryInput = InferOutput<typeof DescribeQuerySchema>;
