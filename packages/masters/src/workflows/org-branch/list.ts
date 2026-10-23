import { executeFacetedQuery } from "#/query/executor";
import { ORG_BRANCH_SOURCE } from "#/query/org-branches";
import { andNodes, filterCondition } from "#/query/scope";
import type { OrgBranch } from "#/types";
import { OrgBranchFiltersSchema } from "#/types";

import { Workflow } from "@aspen-os/platform/server";
import { object, optional } from "valibot";

/**
 * Compatibility shim over the shared faceted engine. Legacy semantics
 * preserved: optional type/parent filters. Previously unordered and
 * unbounded — now ordered by the source default (`name`, `id`) and capped
 * at 1000 rows.
 */
export const listOrgBranches = Workflow.name("masters.org_branch.list")
  .input(object({ filters: optional(OrgBranchFiltersSchema) }))
  .handler(async (input, ctx) =>
    ctx.step.run("query", () => {
      const parsed = input.filters ?? {};
      return executeFacetedQuery<OrgBranch>(
        ORG_BRANCH_SOURCE,
        {
          filter: andNodes("masters.org_branch.list-filter", [
            parsed.type === undefined ? undefined : filterCondition("type", "eq", parsed.type),
            parsed.parentOrgBranch === undefined
              ? undefined
              : filterCondition("parentOrgBranch", "eq", parsed.parentOrgBranch),
          ]),
          page: { limit: 1000, offset: 0 },
        },
        ctx.db,
      );
    }),
  );
