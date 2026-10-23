import { defineSource } from "#/query/define-source";
import type { QuerySourceConfig } from "#/query/define-source";

/** Faceted query surface for `org_branch`. */
export const ORG_BRANCH_SOURCE: QuerySourceConfig = defineSource({
  columns: [
    { id: "id", operators: ["eq", "in"], type: "string" },
    { id: "name", searchable: true, type: "string" },
    { id: "code", searchable: true, type: "string" },
    { id: "type", type: "enum" },
    { id: "parentOrgBranch", operators: ["eq", "in", "isEmpty"], type: "string" },
    { id: "gstin", type: "string" },
  ],
  defaultSort: [
    { columnId: "name", direction: "asc" },
    { columnId: "id", direction: "asc" },
  ],
  proofs: [
    { columns: ["type"], kind: "btree" },
    { columns: ["parentOrgBranch"], kind: "btree" },
    { columns: ["code"], kind: "btree" },
    { columns: ["name"], kind: "btree" },
  ],
  scope: { kind: "none" },
  search: { trigramIndex: "idx_org_branch_search" },
  sortable: ["name", "code", "type", "id"],
  source: "masters.org-branch.query",
  table: "org_branch",
});
