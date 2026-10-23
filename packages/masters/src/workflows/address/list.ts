import { ADDRESS_SOURCE } from "#/query/addresses";
import { executeFacetedQuery } from "#/query/executor";
import { filterCondition, resolveScopeFilter } from "#/query/scope";
import type { MasterAddress } from "#/types";
import { ListAddressesSchema } from "#/types";

import { Workflow } from "@aspen-os/platform/server";

/**
 * Compatibility shim over the shared faceted engine. Legacy semantics
 * preserved: optional entity scope plus the uppercased country match.
 * Previously unordered and unbounded — now ordered by the source default
 * (`country`, `id`) and capped at 1000 rows.
 */
export const listAddresses = Workflow.name("masters.address.list")
  .input(ListAddressesSchema)
  .handler(async (input, ctx) =>
    ctx.step.run("query", () => {
      const parsed = input.filters ?? {};
      return executeFacetedQuery<MasterAddress>(
        ADDRESS_SOURCE,
        {
          filter:
            parsed.country === undefined
              ? undefined
              : filterCondition("country", "eq", parsed.country.toUpperCase()),
          page: { limit: 1000, offset: 0 },
          scopeFilter: resolveScopeFilter(ADDRESS_SOURCE.source, ADDRESS_SOURCE.scope, input),
        },
        ctx.db,
      );
    }),
  );
