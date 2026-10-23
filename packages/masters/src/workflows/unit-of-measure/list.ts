import { executeFacetedQuery } from "#/query/executor";
import { andNodes, filterCondition } from "#/query/scope";
import { UNIT_OF_MEASURE_SOURCE } from "#/query/units-of-measure";
import type { MasterUnitOfMeasure } from "#/types";
import { ListUnitsOfMeasureSchema } from "#/types";

import { Workflow } from "@aspen-os/platform/server";

/**
 * Compatibility shim over the shared faceted engine. Legacy semantics
 * preserved: optional category/active/status filters, `category`/`code`
 * ordering (plus the `id` tiebreaker), and the 100/0 limit/offset defaults.
 * One narrowing: legacy search also matched alias rows via a join the
 * faceted path deliberately excludes — search now covers code/name/symbol
 * only.
 */
export const listUnitsOfMeasure = Workflow.name("masters.unit-of-measure.list")
  .input(ListUnitsOfMeasureSchema)
  .handler(async (input, ctx) =>
    ctx.step.run("query", () => {
      const parsed = input.filters ?? {};
      return executeFacetedQuery<MasterUnitOfMeasure>(
        UNIT_OF_MEASURE_SOURCE,
        {
          filter: andNodes("masters.unit-of-measure.list-filter", [
            parsed.category === undefined
              ? undefined
              : filterCondition("category", "eq", parsed.category),
            parsed.isActive === undefined
              ? undefined
              : filterCondition("isActive", "eq", parsed.isActive),
            parsed.status === undefined
              ? undefined
              : filterCondition("status", "eq", parsed.status),
          ]),
          page: { limit: input.limit ?? 100, offset: input.offset ?? 0 },
          search: parsed.search,
        },
        ctx.db,
      );
    }),
  );
