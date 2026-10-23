import { masterPaymentMethod } from "#/db-schemas/payment-method";
import { defineFacetedQueryWorkflow } from "#/query/define-workflow";
import { PAYMENT_METHOD_SOURCE } from "#/query/payment-methods";
import { QueryPaymentMethodsSchema } from "#/schemas/query";

export const queryPaymentMethods = defineFacetedQueryWorkflow({
  schema: QueryPaymentMethodsSchema,
  source: PAYMENT_METHOD_SOURCE,
  table: masterPaymentMethod,
});
