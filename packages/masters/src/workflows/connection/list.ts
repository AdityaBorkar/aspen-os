import { CONNECTION_SOURCE } from "#/query/connections";
import { executeFacetedQuery } from "#/query/executor";
import { andNodes, filterCondition, resolveScopeFilter } from "#/query/scope";
import type { MasterConnection } from "#/types";
import { ListConnectionsSchema } from "#/types";

import { Workflow } from "@aspen-os/platform/server";

/**
 * Compatibility shim over the shared faceted engine. Legacy semantics
 * preserved: mandatory entity scope plus optional type/status filters, with
 * search through the shared annex. The annex also covers `description`
 * (legacy searched name + base URL only). Previously unordered and
 * unbounded — now ordered by the source default (`name`, `id`) and capped
 * at 1000 rows.
 */
export const listConnections = Workflow.name("masters.connection.list")
  .input(ListConnectionsSchema)
  .handler(async (input, ctx) =>
    ctx.step.run("query", () => {
      const parsed = input.filters ?? {};
      return executeFacetedQuery<MasterConnection>(
        CONNECTION_SOURCE,
        {
          filter: andNodes("masters.connection.list-filter", [
            parsed.type === undefined ? undefined : filterCondition("type", "eq", parsed.type),
            parsed.status === undefined
              ? undefined
              : filterCondition("status", "eq", parsed.status),
          ]),
          page: { limit: 1000, offset: 0 },
          scopeFilter: resolveScopeFilter(CONNECTION_SOURCE.source, CONNECTION_SOURCE.scope, input),
          search: parsed.search,
        },
        ctx.db,
      );
    }),
  );
