import type { QuerySourceConfig } from "#/query/define-source";
import type { QueryFilterNode, QueryPage, QueryParamSpec, QuerySortOrder } from "#/query/model";
import { andNodes } from "#/query/scope";

import {
  buildFacetedWhere,
  classifyFacets,
  QueryError,
  quotePgIdent,
} from "@adistack/query/backend";
import type { ColumnSemantics } from "@adistack/query/backend";
import type { JsonValue } from "@aspen-os/platform/server";
import { sql } from "drizzle-orm";
import type { SQL } from "drizzle-orm";

/**
 * Single execution path from filter trees to rows. Every `*.query`
 * workflow and every `*.list` compatibility shim funnels through
 * {@link executeFacetedQuery}.
 *
 * The SQL is derived from `@adistack/query` directly: the `WHERE`
 * fragment comes from `buildFacetedWhere`, identifiers are quoted with
 * the engine's `quotePgIdent`, and the assembled statement — `SELECT`
 * plus `WHERE` plus `ORDER BY` plus `LIMIT`/`OFFSET` — is executed with
 * one parameterized `db.execute()` call. Drizzle is transport only
 * (placeholder binding + row delivery); no query-builder assembly, no
 * per-workflow SQL of any kind.
 */

/** Caller-supplied query envelope (valibot output; see `#/schemas/query`). */
export interface FacetedQueryRequest {
  readonly boundParams?: Record<string, JsonValue>;
  readonly filter?: QueryFilterNode;
  readonly page?: QueryPage;
  readonly params?: QueryParamSpec[];
  readonly scopeFilter?: QueryFilterNode;
  readonly search?: string;
  readonly sort?: QuerySortOrder[];
}

/** Minimal database surface: one parameterized execution. */
export interface FacetedQueryDatabase {
  execute: (query: SQL) => PromiseLike<unknown[]>;
}

/** Complete parameterized statement (`$n` placeholders, ordered params). */
export interface FacetedStatement {
  readonly params: unknown[];
  readonly text: string;
}

function resolveSort(
  source: QuerySourceConfig,
  sort: readonly QuerySortOrder[] | undefined,
): QuerySortOrder[] {
  const effective = sort !== undefined && sort.length > 0 ? [...sort] : [...source.defaultSort];
  for (const entry of effective) {
    if (!source.sortable.includes(entry.columnId)) {
      throw new QueryError("UNKNOWN_COLUMN", `Invalid sort: Unknown column "${entry.columnId}"`, {
        columnId: entry.columnId,
      });
    }
  }
  return effective;
}

interface ResolvedPage {
  limit: number;
  offset: number;
}

function resolvePage(page: QueryPage | undefined): ResolvedPage {
  const limit = page?.limit ?? 50;
  const offset = page?.offset ?? 0;
  if (!Number.isInteger(limit) || limit < 1 || limit > 1000) {
    throw new QueryError(
      "INVALID_FILTER_VALUE",
      "page.limit must be an integer between 1 and 1000",
      {
        hint: "keyset pages carry limit + offset; no unbounded scans",
      },
    );
  }
  if (!Number.isInteger(offset) || offset < 0) {
    throw new QueryError("INVALID_FILTER_VALUE", "page.offset must be a non-negative integer", {
      hint: "keyset pages carry limit + offset; no unbounded scans",
    });
  }
  return { limit, offset };
}

function resolveSearchTerm(
  source: QuerySourceConfig,
  search: string | undefined,
): QueryFilterNode | undefined {
  if (search === undefined) {
    return undefined;
  }
  // Blank terms vanish; short terms prune (runtime prune semantics —
  // friendlier than authoring-time rejection for search-as-you-type).
  if (search.trim().length < source.search.minTermLength) {
    return undefined;
  }
  return {
    condition: {
      columnId: "_search",
      combinator: "and",
      id: `${source.source}-search`,
      operator: "contains",
      value: { kind: "literal", value: search },
    },
    kind: "condition",
  };
}

function resolveOrderText(source: QuerySourceConfig, sort: readonly QuerySortOrder[]): string {
  return sort
    .map((entry) => {
      const physical = source.mapping[entry.columnId];
      if (physical === undefined) {
        throw new QueryError(
          "MISSING_MAPPING",
          `Sort column "${entry.columnId}" has no physical mapping`,
          { columnId: entry.columnId },
        );
      }
      // Sort membership was already validated by `resolveSort`; the lookup
      // guards mapping integrity only. Direction is allowlisted above —
      // no user text reaches the statement except as bound params.
      const direction = entry.direction === "desc" ? "DESC" : "ASC";
      return `${quotePgIdent(physical)} ${direction}`;
    })
    .join(", ");
}

/**
 * Pure statement core: classify → validate → emit → assemble. Tested
 * without a DB; every emission claim is asserted against the returned
 * text and params. Placeholder numbering runs across the whole
 * statement: the `WHERE` fragment's `$1..$k`, then `LIMIT $k+1`,
 * `OFFSET $k+2`.
 */
export function buildFacetedStatement(
  source: QuerySourceConfig,
  request: FacetedQueryRequest,
): FacetedStatement {
  const sort = resolveSort(source, request.sort);
  const { limit, offset } = resolvePage(request.page);
  const tree = andNodes(`${source.source}-root`, [
    request.scopeFilter,
    resolveSearchTerm(source, request.search),
    request.filter,
  ]);
  const params = request.params ?? [];
  const columns = new Map<string, ColumnSemantics>(
    source.columns.map((column) => [column.id, column]),
  );
  const faceted =
    tree === undefined
      ? {
          facets: {},
          page: { limit, offset },
          params,
          source: source.source,
        }
      : classifyFacets(tree, {
          boundParams: request.boundParams,
          columns,
          indexProofs: source.proofs,
          params,
          searchAnnex: {
            maxColumns: source.search.maxColumns,
            minTermLength: source.search.minTermLength,
            trigramIndex: source.search.trigramIndex,
          },
          sort,
          source: source.source,
        });
  const where = buildFacetedWhere(faceted, source.columns, source.mapping, {
    boundParams: request.boundParams,
    indexProofs: source.proofs,
  });
  const limitPosition = where.params.length + 1;
  const offsetPosition = where.params.length + 2;
  const text =
    `SELECT * FROM ${quotePgIdent(source.table)}${
      where.sql === "" ? "" : ` WHERE ${where.sql}`
    } ORDER BY ${resolveOrderText(source, sort)}` +
    ` LIMIT $${limitPosition} OFFSET $${offsetPosition}`;
  return { params: [...where.params, limit, offset], text };
}

/**
 * Bind a `$n`-placeholder statement for drizzle transport. Values stay
 * bound — only engine-generated placeholders are spliced, never values.
 */
function toDrizzleSql(statement: FacetedStatement): SQL {
  const tokens = statement.text.split(/\$(?<position>\d+)/g);
  let query: SQL = sql.raw(tokens[0] ?? "");
  for (let index = 1; index + 1 < tokens.length; index += 2) {
    const position = Number(tokens[index]);
    if (!Number.isInteger(position) || position < 1 || position > statement.params.length) {
      throw new QueryError(
        "INVALID_FILTER_VALUE",
        `Emitted placeholder $${tokens[index]} has no bound param`,
        { hint: "this is an engine/emitter mismatch — report it, do not retry" },
      );
    }
    query = sql`${query}${statement.params[position - 1]}${sql.raw(tokens[index + 1] ?? "")}`;
  }
  return query;
}

/**
 * Assemble the engine-derived statement and execute it directly: one
 * parameterized `db.execute()` per query. Row types bind at the call
 * site (`SELECT *` returns the source table's shape).
 */
export async function executeFacetedQuery<TRow>(
  source: QuerySourceConfig,
  request: FacetedQueryRequest,
  db: FacetedQueryDatabase,
): Promise<TRow[]> {
  const statement = buildFacetedStatement(source, request);
  const delivered = await db.execute(toDrizzleSql(statement));
  // SAFETY: the statement is `SELECT *` from the source's own table, so
  // every delivered row has that table's shape; the caller names it via `TRow`.
  return delivered as TRow[];
}
