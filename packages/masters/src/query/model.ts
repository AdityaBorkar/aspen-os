/**
 * Faceted-query shapes for `@aspen-os/masters`.
 *
 * Every predicate type is imported from `@adistack/query/backend` — the
 * single semantic gate (`classifyFacets` / `buildFacetedWhere`). Nothing
 * here mirrors the engine by hand, so engine evolution is a compile error
 * here, never a silent runtime divergence. Only the source-id allowlist
 * (masters' own workflow names) and the static annex options (the
 * deployment-independent half of the engine's `ClassifyContext.searchAnnex`)
 * are declared locally.
 *
 * The engine ships raw `src/*.ts` with `.ts`-suffixed imports, so the root
 * `tsconfig.json` keeps `allowImportingTsExtensions` — it exists for the
 * engine's sources, not ours (no masters file imports with an extension).
 */

export type {
  ColumnDataType as QueryColumnType,
  ColumnMapping as QueryColumnMapping,
  FacetColumn as QueryColumn,
  FilterCondition as QueryFilterCondition,
  FilterNode as QueryFilterNode,
  FilterOperator as QueryOperator,
  FilterValue as QueryFilterValue,
  IndexProof as QueryIndexProof,
  Page as QueryPage,
  ParamSpec as QueryParamSpec,
  ParamType as QueryParamType,
  SortOrder as QuerySortOrder,
} from "@adistack/query/backend";
export { FILTER_OPERATORS as QUERY_OPERATORS } from "@adistack/query/backend";

/** Source-id allowlist: the eight `*.query` workflow names. */
export const QUERY_SOURCE_IDS = [
  "masters.address.query",
  "masters.connection.query",
  "masters.contact.query",
  "masters.entity.query",
  "masters.label.query",
  "masters.org-branch.query",
  "masters.payment-method.query",
  "masters.unit-of-measure.query",
] as const;

export type QuerySourceId = (typeof QUERY_SOURCE_IDS)[number];

/**
 * Static annex options for one source: the admission triple minus the
 * per-request `columns`/`term`. `trigramIndex` names the pg_trgm GIN the
 * annex requires; it stays declared even though no such index is
 * provisioned yet (the engine fails closed without a name, and v1 executes
 * the annex via `ILIKE`). `describe` reports `provisioned: false` so
 * clients never mistake the name for a deployed index.
 */
export interface QuerySearchAnnex {
  readonly maxColumns: number;
  readonly minTermLength: number;
  readonly trigramIndex: string;
}
