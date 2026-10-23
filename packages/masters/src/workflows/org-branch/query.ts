import { orgBranch } from "#/db-schemas/org-branch";
import { defineFacetedQueryWorkflow } from "#/query/define-workflow";
import { ORG_BRANCH_SOURCE } from "#/query/org-branches";
import { QueryOrgBranchesSchema } from "#/schemas/query";

export const queryOrgBranches = defineFacetedQueryWorkflow({
  schema: QueryOrgBranchesSchema,
  source: ORG_BRANCH_SOURCE,
  table: orgBranch,
});
