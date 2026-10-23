import { ADDRESS_SOURCE } from "#/query/addresses";
import { CONNECTION_SOURCE } from "#/query/connections";
import { CONTACT_SOURCE } from "#/query/contacts";
import type { QuerySourceConfig } from "#/query/define-source";
import { ENTITY_SOURCE } from "#/query/entities";
import { LABEL_SOURCE } from "#/query/labels";
import type { QuerySearchAnnex, QuerySourceId } from "#/query/model";
import { ORG_BRANCH_SOURCE } from "#/query/org-branches";
import { PAYMENT_METHOD_SOURCE } from "#/query/payment-methods";
import { UNIT_OF_MEASURE_SOURCE } from "#/query/units-of-measure";

import type { ColumnMapping, FacetColumn, IndexProof, SortOrder } from "@adistack/query/backend";

/**
 * Source-id allowlist: one config per `*.query` workflow. `BaseQuery.source`
 * and explorer `domain` resolve through this map — one name per record set.
 */
export const QUERY_SOURCES = {
  "masters.address.query": ADDRESS_SOURCE,
  "masters.connection.query": CONNECTION_SOURCE,
  "masters.contact.query": CONTACT_SOURCE,
  "masters.entity.query": ENTITY_SOURCE,
  "masters.label.query": LABEL_SOURCE,
  "masters.org-branch.query": ORG_BRANCH_SOURCE,
  "masters.payment-method.query": PAYMENT_METHOD_SOURCE,
  "masters.unit-of-measure.query": UNIT_OF_MEASURE_SOURCE,
} satisfies Record<QuerySourceId, QuerySourceConfig>;

export function getQuerySource(source: QuerySourceId): QuerySourceConfig {
  return QUERY_SOURCES[source];
}

/** Serializable description served by `masters.query.describe` (no DB touch). */
export interface QuerySourceDescription {
  readonly columns: FacetColumn[];
  readonly defaultSort: SortOrder[];
  readonly mapping: ColumnMapping;
  readonly proofs: IndexProof[];
  readonly scope: QuerySourceConfig["scope"];
  readonly search: QuerySearchAnnex & {
    readonly columns: readonly string[];
    /** No pg_trgm GIN is provisioned — the annex executes via `ILIKE`, unindexed. */
    readonly provisioned: boolean;
  };
  readonly sortable: readonly string[];
  readonly source: QuerySourceId;
  readonly table: string;
}

/**
 * Filter-view descriptor for a source: column configs, sort contract,
 * scope contract, proofs, and the annex admission triple. Consumers render
 * filter editors from this instead of hand-rolling column lists.
 */
export function describeSource(source: QuerySourceId): QuerySourceDescription {
  const config = getQuerySource(source);
  return {
    columns: [...config.columns],
    defaultSort: [...config.defaultSort],
    mapping: { ...config.mapping },
    proofs: [...config.proofs],
    scope: config.scope,
    search: {
      columns: config.columns
        .filter((column) => column.searchable === true)
        .map((column) => column.id),
      maxColumns: config.search.maxColumns,
      minTermLength: config.search.minTermLength,
      provisioned: false,
      trigramIndex: config.search.trigramIndex,
    },
    sortable: [...config.sortable],
    source: config.source,
    table: config.table,
  };
}
