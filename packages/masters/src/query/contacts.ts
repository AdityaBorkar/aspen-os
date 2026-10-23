import { defineSource } from "#/query/define-source";
import type { QuerySourceConfig } from "#/query/define-source";

/** Faceted query surface for `master_contact`. */
export const CONTACT_SOURCE: QuerySourceConfig = defineSource({
  columns: [
    { id: "id", operators: ["eq", "in"], type: "string" },
    { id: "name", searchable: true, type: "string" },
    { id: "firstName", searchable: true, type: "string" },
    { id: "lastName", searchable: true, type: "string" },
    { id: "email", searchable: true, type: "string" },
    { id: "company", searchable: true, type: "string" },
    { id: "phone", type: "string" },
    { id: "title", type: "string" },
    { id: "type", type: "enum" },
    { id: "entityType", type: "enum" },
    { id: "entityId", operators: ["eq", "in", "isEmpty"], type: "string" },
    { id: "isRemoved", operators: ["eq"], type: "boolean" },
    { id: "createdAt", type: "date" },
  ],
  defaultSort: [
    { columnId: "name", direction: "asc" },
    { columnId: "id", direction: "asc" },
  ],
  proofs: [
    { columns: ["entityType", "entityId"], kind: "btree" },
    { columns: ["type"], kind: "btree" },
    { columns: ["email"], kind: "btree" },
    { columns: ["name"], kind: "btree" },
  ],
  scope: { kind: "entity", required: false },
  search: { trigramIndex: "idx_master_contact_search" },
  sortable: ["name", "email", "company", "type", "createdAt", "id"],
  source: "masters.contact.query",
  table: "master_contact",
});
