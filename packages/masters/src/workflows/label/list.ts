import { executeFacetedQuery } from "#/query/executor";
import { LABEL_SOURCE } from "#/query/labels";
import { resolveScopeFilter } from "#/query/scope";
import type { MasterLabel } from "#/types";
import { ListLabelsSchema } from "#/types";

import { Workflow } from "@aspen-os/platform/server";

/**
 * Compatibility shim over the shared faceted engine. Scope narrowing is the
 * same `labelScopeFilter` the `query` workflow uses — one semantic, not
 * two. Two intentional alignments: `includeGlobal: false` without a scope
 * now fails closed (no sargable reading exists) instead of returning every
 * scoped label, and limits above 1000 fail closed instead of scanning
 * unbounded.
 */
export const listLabels = Workflow.name("masters.label.list")
  .input(ListLabelsSchema)
  .handler(async (input, ctx) =>
    ctx.step.run("query", () => {
      const filters = input.filters ?? {};
      return executeFacetedQuery<MasterLabel>(
        LABEL_SOURCE,
        {
          page: { limit: input.limit ?? 50, offset: input.offset ?? 0 },
          scopeFilter: resolveScopeFilter(LABEL_SOURCE.source, LABEL_SOURCE.scope, {
            includeGlobal: input.includeGlobal,
            scopeId: input.scopeId ?? filters.scopeId ?? undefined,
            scopeType: input.scopeType ?? filters.scopeType ?? undefined,
          }),
          search: filters.search,
        },
        ctx.db,
      );
    }),
  );
