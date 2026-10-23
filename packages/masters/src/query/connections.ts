import { defineSource } from "#/query/define-source";
import type { QuerySourceConfig } from "#/query/define-source";

/**
 * Faceted query surface for `master_connection`. `baseUrl` is searchable
 * so the legacy `connection.list` search (name + base URL) keeps working
 * through the shared annex.
 */
export const CONNECTION_SOURCE: QuerySourceConfig = defineSource({
  columns: [
    { id: "id", operators: ["eq", "in"], type: "string" },
    { id: "name", searchable: true, type: "string" },
    { id: "description", searchable: true, type: "string" },
    { id: "type", type: "enum" },
    { id: "status", type: "enum" },
    { id: "entityType", type: "enum" },
    { id: "entityId", operators: ["eq", "in", "isEmpty"], type: "string" },
    { id: "baseUrl", searchable: true, type: "string" },
    { id: "lastUsedAt", type: "date" },
    { id: "lastTestedAt", type: "date" },
  ],
  defaultSort: [
    { columnId: "name", direction: "asc" },
    { columnId: "id", direction: "asc" },
  ],
  proofs: [
    { columns: ["entityType", "entityId"], kind: "btree" },
    { columns: ["status"], kind: "btree" },
    { columns: ["type"], kind: "btree" },
    { columns: ["name"], kind: "btree" },
  ],
  scope: { kind: "entity", required: true },
  search: { trigramIndex: "idx_master_connection_search" },
  sortable: ["name", "type", "status", "lastUsedAt", "id"],
  source: "masters.connection.query",
  table: "master_connection",
});
