import { masterContact } from "#/db-schemas/contact";
import { CONTACT_SOURCE } from "#/query/contacts";
import { defineFacetedQueryWorkflow } from "#/query/define-workflow";
import { QueryContactsSchema } from "#/schemas/query";

export const queryContacts = defineFacetedQueryWorkflow({
  schema: QueryContactsSchema,
  source: CONTACT_SOURCE,
  table: masterContact,
});
