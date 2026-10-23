import { defineSource } from "#/query/define-source";
import type { QuerySourceConfig } from "#/query/define-source";

/**
 * Faceted query surface for `master_payment_method`. Secret-ish detail
 * fields (`accountNumber`, `upiId`, …) are not filter-view columns in v1.
 * `createdAt` exists so the legacy `payment-method.list` order
 * (newest first) keeps working through the shared engine.
 */
export const PAYMENT_METHOD_SOURCE: QuerySourceConfig = defineSource({
  columns: [
    { id: "id", operators: ["eq", "in"], type: "string" },
    { id: "name", searchable: true, type: "string" },
    { id: "type", type: "enum" },
    { id: "status", type: "enum" },
    { id: "direction", type: "enum" },
    { id: "entityType", type: "enum" },
    { id: "entityId", operators: ["eq", "in", "isEmpty"], type: "string" },
    { id: "isActive", operators: ["eq"], type: "boolean" },
    { id: "isPrimary", operators: ["eq"], type: "boolean" },
    { id: "currency", type: "string" },
    { id: "bankName", searchable: true, type: "string" },
    { id: "createdAt", type: "date" },
  ],
  defaultSort: [
    { columnId: "name", direction: "asc" },
    { columnId: "id", direction: "asc" },
  ],
  proofs: [
    { columns: ["entityType", "entityId"], kind: "btree" },
    { columns: ["type"], kind: "btree" },
    { columns: ["isPrimary"], kind: "btree" },
    { columns: ["isActive"], kind: "btree" },
    { columns: ["name"], kind: "btree" },
  ],
  scope: { kind: "entity", required: true },
  search: { trigramIndex: "idx_master_payment_method_search" },
  sortable: ["name", "type", "status", "direction", "isActive", "createdAt", "id"],
  source: "masters.payment-method.query",
  table: "master_payment_method",
});
