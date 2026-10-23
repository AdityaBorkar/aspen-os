import { masterLabel } from "#/db-schemas/label";
import { defineFacetedQueryWorkflow } from "#/query/define-workflow";
import { LABEL_SOURCE } from "#/query/labels";
import { QueryLabelsSchema } from "#/schemas/query";

export const queryLabels = defineFacetedQueryWorkflow({
  schema: QueryLabelsSchema,
  source: LABEL_SOURCE,
  table: masterLabel,
});
