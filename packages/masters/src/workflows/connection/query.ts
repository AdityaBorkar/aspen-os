import { masterConnection } from "#/db-schemas/connection";
import { CONNECTION_SOURCE } from "#/query/connections";
import { defineFacetedQueryWorkflow } from "#/query/define-workflow";
import { QueryConnectionsSchema } from "#/schemas/query";

export const queryConnections = defineFacetedQueryWorkflow({
  schema: QueryConnectionsSchema,
  source: CONNECTION_SOURCE,
  table: masterConnection,
});
