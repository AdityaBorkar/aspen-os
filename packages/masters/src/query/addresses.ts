import { defineSource } from "#/query/define-source";
import type { QuerySourceConfig } from "#/query/define-source";

/** Faceted query surface for `master_address`. */
export const ADDRESS_SOURCE: QuerySourceConfig = defineSource({
  columns: [
    { id: "id", operators: ["eq", "in"], type: "string" },
    { id: "line1", searchable: true, type: "string" },
    { id: "line2", type: "string" },
    { id: "city", searchable: true, type: "string" },
    { id: "state", type: "string" },
    { id: "postalCode", type: "string" },
    { id: "country", type: "string" },
    { id: "label", searchable: true, type: "string" },
    { id: "entityType", type: "enum" },
    { id: "entityId", operators: ["eq", "in", "isEmpty"], type: "string" },
  ],
  defaultSort: [
    { columnId: "country", direction: "asc" },
    { columnId: "id", direction: "asc" },
  ],
  proofs: [
    { columns: ["entityType", "entityId"], kind: "btree" },
    { columns: ["country"], kind: "btree" },
    { columns: ["city"], kind: "btree" },
  ],
  scope: { kind: "entity", required: false },
  search: { trigramIndex: "idx_master_address_search" },
  sortable: ["country", "city", "line1", "id"],
  source: "masters.address.query",
  table: "master_address",
});
