import { masterUnitOfMeasure } from "#/db-schemas/unit-of-measure";
import { defineFacetedQueryWorkflow } from "#/query/define-workflow";
import { UNIT_OF_MEASURE_SOURCE } from "#/query/units-of-measure";
import { QueryUnitsOfMeasureSchema } from "#/schemas/query";

export const queryUnitsOfMeasure = defineFacetedQueryWorkflow({
  schema: QueryUnitsOfMeasureSchema,
  source: UNIT_OF_MEASURE_SOURCE,
  table: masterUnitOfMeasure,
});
