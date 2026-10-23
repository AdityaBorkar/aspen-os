import { defineSource } from "#/query/define-source";
import type { QuerySourceConfig } from "#/query/define-source";

/** Faceted query surface for `master_entity`. */
export const ENTITY_SOURCE: QuerySourceConfig = defineSource({
  columns: [
    { id: "id", operators: ["eq", "in"], type: "string" },
    { id: "name", searchable: true, type: "string" },
    { id: "code", searchable: true, type: "string" },
    { id: "type", type: "enum" },
    { id: "status", type: "enum" },
    { id: "organizationId", operators: ["eq", "in", "isEmpty"], type: "string" },
    { id: "industry", type: "string" },
    { id: "registrationNumber", searchable: true, type: "string" },
    { id: "foundedDate", type: "date" },
  ],
  defaultSort: [
    { columnId: "name", direction: "asc" },
    { columnId: "id", direction: "asc" },
  ],
  proofs: [
    { columns: ["type"], kind: "btree" },
    { columns: ["status"], kind: "btree" },
    { columns: ["organizationId"], kind: "btree" },
    { columns: ["code"], kind: "btree" },
    { columns: ["name"], kind: "btree" },
  ],
  scope: { kind: "none" },
  search: { trigramIndex: "idx_master_entity_search" },
  sortable: ["name", "code", "type", "status", "foundedDate", "id"],
  source: "masters.entity.query",
  table: "master_entity",
});
