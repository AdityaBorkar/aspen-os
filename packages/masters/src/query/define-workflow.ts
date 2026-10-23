import type { QuerySourceConfig } from "#/query/define-source";
import { executeFacetedQuery } from "#/query/executor";
import { resolveScopeFilter } from "#/query/scope";
import type { EntityScopeInput, LabelScopeInput } from "#/query/scope";

import type { FilterNode, Page, ParamSpec, SortOrder } from "@adistack/query/backend";
import { Workflow } from "@aspen-os/platform/server";
import type { JsonValue } from "@aspen-os/platform/server";
import type { InferSelectModel } from "drizzle-orm";
import type { PgTable } from "drizzle-orm/pg-core";
import type { GenericSchema, InferOutput } from "valibot";

/**
 * Envelope every faceted query schema embeds: the shared filter/page/sort
 * inputs plus both scope vocabularies (each source reads only its own via
 * its `scope` declaration in `#/query/scope`).
 */
export interface FacetedWorkflowInput {
  readonly boundParams?: Record<string, JsonValue>;
  readonly entityId?: string;
  readonly entityType?: string;
  readonly filter?: FilterNode;
  readonly includeGlobal?: boolean;
  readonly page?: Page;
  readonly params?: ParamSpec[];
  readonly scopeId?: string | null;
  readonly scopeType?: string | null;
  readonly search?: string;
  readonly sort?: SortOrder[];
}

export interface FacetedWorkflowDefinition<TTable extends PgTable, TSchema extends GenericSchema> {
  readonly schema: TSchema;
  readonly source: QuerySourceConfig;
  readonly table: TTable;
}

/**
 * Single construction path for every `*.query` workflow. Scope arms come
 * from the source's `scope` declaration — workflow files stay one-liners
 * and never branch on scope shape. The engine-derived statement executes
 * directly; row types bind from the table (`SELECT *` returns its shape).
 */
export function defineFacetedQueryWorkflow<TTable extends PgTable, TSchema extends GenericSchema>(
  definition: FacetedWorkflowDefinition<TTable, TSchema>,
): Workflow<InferOutput<TSchema>, InferSelectModel<TTable>[]> {
  const { schema, source } = definition;
  return Workflow.name(source.source)
    .input(schema)
    .handler(async (rawInput, ctx) =>
      ctx.step.run("query", () => {
        // SAFETY: every faceted query schema embeds the shared envelope
        // (`QueryEnvelopeEntries` + its scope inputs), so the validated
        // input always satisfies `FacetedWorkflowInput` structurally.
        const input = rawInput as FacetedWorkflowInput;
        const scopeInput: EntityScopeInput & LabelScopeInput = {
          entityId: input.entityId,
          entityType: input.entityType,
          includeGlobal: input.includeGlobal,
          scopeId: input.scopeId,
          scopeType: input.scopeType,
        };
        return executeFacetedQuery<InferSelectModel<TTable>>(
          source,
          {
            boundParams: input.boundParams,
            filter: input.filter,
            page: input.page,
            params: input.params,
            scopeFilter: resolveScopeFilter(source.source, source.scope, scopeInput),
            search: input.search,
            sort: input.sort,
          },
          ctx.db,
        );
      }),
    );
}
