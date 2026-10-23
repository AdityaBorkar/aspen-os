import type { QuerySourceId, QuerySearchAnnex } from "#/query/model";

import type {
  ColumnMapping,
  FacetColumn,
  FilterOperator,
  IndexProof,
  SortOrder,
} from "@adistack/query/backend";

/** Scope contract for one source: how callers narrow the record set. */
export type QueryScopeDecl =
  | { readonly kind: "none" }
  | { readonly kind: "entity"; readonly required: boolean }
  | { readonly kind: "label" };

/** Static query config for one masters resource (data only — no DB access). */
export interface QuerySourceConfig {
  readonly columns: FacetColumn[];
  readonly defaultSort: SortOrder[];
  readonly mapping: ColumnMapping;
  readonly proofs: IndexProof[];
  readonly scope: QueryScopeDecl;
  readonly search: QuerySearchAnnex;
  readonly sortable: readonly string[];
  readonly source: QuerySourceId;
  /** Physical table for `FROM` (quoted via the engine at emission). */
  readonly table: string;
}

/** One column declaration: id is the stable filter-view key, physical defaults to its snake_case. */
export interface QueryColumnDecl {
  readonly id: string;
  readonly operators?: readonly FilterOperator[];
  readonly physical?: string;
  readonly searchable?: boolean;
  readonly type: FacetColumn["type"];
}

export interface QuerySearchDecl {
  readonly maxColumns?: number;
  readonly minTermLength?: number;
  readonly trigramIndex: string;
}

export interface DefineSourceDefinition {
  readonly columns: readonly QueryColumnDecl[];
  readonly defaultSort: readonly SortOrder[];
  readonly proofs: readonly IndexProof[];
  readonly scope: QueryScopeDecl;
  readonly search: QuerySearchDecl;
  readonly sortable: readonly string[];
  readonly source: QuerySourceId;
  readonly table: string;
}

function toPhysical(id: string): string {
  return id.replace(/(?<upper>[A-Z])/g, "_$1").toLowerCase();
}

function fail(source: QuerySourceId, message: string): never {
  throw new Error(`Invalid query source "${source}": ${message}`);
}

/**
 * Single construction path for every `*.query` source. Mapping, proof, and
 * sort references are validated against the column list at definition time,
 * so a renamed column id fails fast here instead of drifting across four
 * hand-synced literals.
 */
export function defineSource(definition: DefineSourceDefinition): QuerySourceConfig {
  const ids = new Set(definition.columns.map((column) => column.id));
  for (const columnId of definition.sortable) {
    if (!ids.has(columnId)) {
      fail(definition.source, `sortable column "${columnId}" is not a declared column`);
    }
  }
  if (definition.defaultSort.length === 0) {
    fail(definition.source, "defaultSort must name at least one column");
  }
  for (const entry of definition.defaultSort) {
    if (!definition.sortable.includes(entry.columnId)) {
      fail(definition.source, `defaultSort column "${entry.columnId}" is not sortable`);
    }
  }
  for (const proof of definition.proofs) {
    if (proof.kind === "btree") {
      for (const columnId of proof.columns) {
        if (!ids.has(columnId)) {
          fail(definition.source, `proof column "${columnId}" is not a declared column`);
        }
      }
    }
  }

  if (definition.table.trim() === "") {
    fail(definition.source, "table must name the physical table for FROM");
  }
  const columns: FacetColumn[] = [];
  for (const column of definition.columns) {
    const built: FacetColumn = { id: column.id, type: column.type };
    if (column.operators !== undefined) {
      built.operators = [...column.operators];
    }
    if (column.searchable !== undefined) {
      built.searchable = column.searchable;
    }
    columns.push(built);
  }
  const mapping: ColumnMapping = {};
  for (const column of definition.columns) {
    mapping[column.id] = column.physical ?? toPhysical(column.id);
  }
  const proofs: IndexProof[] = definition.proofs.map((proof) =>
    proof.kind === "btree" ? { columns: [...proof.columns], kind: "btree" } : { ...proof },
  );

  return {
    columns,
    defaultSort: definition.defaultSort.map((entry) => ({ ...entry })),
    mapping,
    proofs,
    scope: definition.scope,
    search: {
      maxColumns: definition.search.maxColumns ?? 5,
      minTermLength: definition.search.minTermLength ?? 2,
      trigramIndex: definition.search.trigramIndex,
    },
    sortable: [...definition.sortable],
    source: definition.source,
    table: definition.table,
  };
}
