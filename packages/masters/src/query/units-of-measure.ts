import { defineSource } from "#/query/define-source";
import type { QuerySourceConfig } from "#/query/define-source";

/**
 * Faceted query surface for `master_unit_of_measure`. Alias/version tables
 * are excluded in v1 (`convert`/`versions` keep their workflows).
 */
export const UNIT_OF_MEASURE_SOURCE: QuerySourceConfig = defineSource({
  columns: [
    { id: "id", operators: ["eq", "in"], type: "string" },
    { id: "name", searchable: true, type: "string" },
    { id: "code", searchable: true, type: "string" },
    { id: "symbol", searchable: true, type: "string" },
    { id: "category", type: "enum" },
    { id: "status", type: "string" },
    { id: "isActive", operators: ["eq"], type: "boolean" },
    { id: "isBaseUnit", operators: ["eq"], type: "boolean" },
    { id: "isDefault", operators: ["eq"], type: "boolean" },
  ],
  defaultSort: [
    { columnId: "category", direction: "asc" },
    { columnId: "code", direction: "asc" },
    { columnId: "id", direction: "asc" },
  ],
  proofs: [
    { columns: ["category"], kind: "btree" },
    { columns: ["status"], kind: "btree" },
    { columns: ["code"], kind: "btree" },
    { columns: ["symbol"], kind: "btree" },
    { columns: ["isActive"], kind: "btree" },
    { columns: ["name"], kind: "btree" },
  ],
  scope: { kind: "none" },
  search: { trigramIndex: "idx_master_uom_search" },
  sortable: ["category", "code", "name", "status", "id"],
  source: "masters.unit-of-measure.query",
  table: "master_unit_of_measure",
});
