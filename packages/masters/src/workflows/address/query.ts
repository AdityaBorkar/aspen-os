import { masterAddress } from "#/db-schemas/address";
import { ADDRESS_SOURCE } from "#/query/addresses";
import { defineFacetedQueryWorkflow } from "#/query/define-workflow";
import { QueryAddressesSchema } from "#/schemas/query";

export const queryAddresses = defineFacetedQueryWorkflow({
  schema: QueryAddressesSchema,
  source: ADDRESS_SOURCE,
  table: masterAddress,
});
