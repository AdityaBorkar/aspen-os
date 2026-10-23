import { masterEntity } from "#/db-schemas/entity";
import { defineFacetedQueryWorkflow } from "#/query/define-workflow";
import { ENTITY_SOURCE } from "#/query/entities";
import { QueryEntitiesSchema } from "#/schemas/query";

export const queryEntities = defineFacetedQueryWorkflow({
  schema: QueryEntitiesSchema,
  source: ENTITY_SOURCE,
  table: masterEntity,
});
