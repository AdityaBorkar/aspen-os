import { defineSource } from "#/query/define-source";
import type { QuerySourceConfig } from "#/query/define-source";

/** Faceted query surface for `master_label`. */
export const LABEL_SOURCE: QuerySourceConfig = defineSource({
  columns: [
    { id: "id", operators: ["eq", "in"], type: "string" },
    { id: "name", searchable: true, type: "string" },
    { id: "color", type: "string" },
    { id: "scopeType", operators: ["eq", "in", "isEmpty"], type: "string" },
    { id: "scopeId", operators: ["eq", "in", "isEmpty"], type: "string" },
  ],
  defaultSort: [
    { columnId: "name", direction: "asc" },
    { columnId: "id", direction: "asc" },
  ],
  proofs: [
    { columns: ["scopeType", "scopeId"], kind: "btree" },
    { columns: ["name"], kind: "btree" },
  ],
  scope: { kind: "label" },
  search: { trigramIndex: "idx_master_label_search" },
  sortable: ["name", "id"],
  source: "masters.label.query",
  table: "master_label",
});
