import { executeFacetedQuery } from "#/query/executor";
import { PAYMENT_METHOD_SOURCE } from "#/query/payment-methods";
import { andNodes, filterCondition, resolveScopeFilter } from "#/query/scope";
import type { MasterPaymentMethod } from "#/types";
import { ListPaymentMethodsSchema } from "#/types";

import { Workflow } from "@aspen-os/platform/server";

/**
 * Compatibility shim over the shared faceted engine. Legacy semantics
 * preserved: mandatory entity scope plus optional direction/status/type
 * filters, newest-first ordering (now with the `id` tiebreaker).
 * Previously unbounded — now capped at 1000 rows.
 */
export const listPaymentMethods = Workflow.name("masters.payment-method.list")
  .input(ListPaymentMethodsSchema)
  .handler(async (input, ctx) =>
    ctx.step.run("query", () =>
      executeFacetedQuery<MasterPaymentMethod>(
        PAYMENT_METHOD_SOURCE,
        {
          filter: andNodes("masters.payment-method.list-filter", [
            input.filters?.direction === undefined
              ? undefined
              : filterCondition("direction", "eq", input.filters.direction),
            input.filters?.status === undefined
              ? undefined
              : filterCondition("status", "eq", input.filters.status),
            input.filters?.type === undefined
              ? undefined
              : filterCondition("type", "eq", input.filters.type),
          ]),
          page: { limit: 1000, offset: 0 },
          scopeFilter: resolveScopeFilter(
            PAYMENT_METHOD_SOURCE.source,
            PAYMENT_METHOD_SOURCE.scope,
            input,
          ),
          sort: [
            { columnId: "createdAt", direction: "desc" },
            { columnId: "id", direction: "asc" },
          ],
        },
        ctx.db,
      ),
    ),
  );
