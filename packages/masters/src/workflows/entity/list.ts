import { ENTITY_SOURCE } from "#/query/entities";
import { executeFacetedQuery } from "#/query/executor";
import { andNodes, filterCondition } from "#/query/scope";
import type { MasterEntity } from "#/types";
import { ListEntitiesSchema } from "#/types";

import { Workflow } from "@aspen-os/platform/server";

/**
 * Compatibility shim over the shared faceted engine. Legacy semantics
 * preserved: optional type/status/organization filters, search across
 * name/code/registration number via the annex, `name` ordering (plus the
 * `id` tiebreaker), and caller-supplied limit/offset. Limits above 1000 now
 * fail closed (`INVALID_FILTER_VALUE`) instead of scanning unbounded.
 */
export const listEntities = Workflow.name("masters.entity.list")
  .input(ListEntitiesSchema)
  .handler(async (input, ctx) =>
    ctx.step.run("query", () => {
      const parsed = input.filters ?? {};
      return executeFacetedQuery<MasterEntity>(
        ENTITY_SOURCE,
        {
          filter: andNodes("masters.entity.list-filter", [
            parsed.type === undefined ? undefined : filterCondition("type", "eq", parsed.type),
            parsed.status === undefined
              ? undefined
              : filterCondition("status", "eq", parsed.status),
            parsed.organizationId === undefined
              ? undefined
              : filterCondition("organizationId", "eq", parsed.organizationId),
          ]),
          page: { limit: parsed.limit ?? 1000, offset: parsed.offset ?? 0 },
          search: parsed.search,
        },
        ctx.db,
      );
    }),
  );
