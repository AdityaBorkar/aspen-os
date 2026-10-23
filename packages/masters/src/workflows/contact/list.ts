import { CONTACT_SOURCE } from "#/query/contacts";
import { executeFacetedQuery } from "#/query/executor";
import { andNodes, filterCondition, resolveScopeFilter } from "#/query/scope";
import type { MasterContact } from "#/types";
import { ListContactsSchema } from "#/types";

import { Workflow } from "@aspen-os/platform/server";

/**
 * Compatibility shim over the shared faceted engine. Legacy semantics
 * preserved: entity scope stays optional, `isRemoved` defaults to false,
 * search fans out across the contact text columns via the annex. Previously
 * unbounded — now capped at 1000 rows (the engine's max page); sort gains
 * the `id` tiebreaker for determinism.
 */
export const listContacts = Workflow.name("masters.contact.list")
  .input(ListContactsSchema)
  .handler(async (input, ctx) =>
    ctx.step.run("query", () => {
      const parsed = input.filters ?? {};
      return executeFacetedQuery<MasterContact>(
        CONTACT_SOURCE,
        {
          filter: andNodes("masters.contact.list-filter", [
            filterCondition("isRemoved", "eq", parsed.isRemoved ?? false),
            parsed.type === undefined ? undefined : filterCondition("type", "eq", parsed.type),
          ]),
          page: { limit: 1000, offset: 0 },
          scopeFilter: resolveScopeFilter(CONTACT_SOURCE.source, CONTACT_SOURCE.scope, input),
          search: parsed.search,
        },
        ctx.db,
      );
    }),
  );
