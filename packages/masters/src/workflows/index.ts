import { createAddress } from "#/workflows/address/create";
import { deleteAddress } from "#/workflows/address/delete";
import { getAddress } from "#/workflows/address/get";
import { listAddresses } from "#/workflows/address/list";
import { queryAddresses } from "#/workflows/address/query";
import { updateAddress } from "#/workflows/address/update";
import { checkConnection } from "#/workflows/connection/check";
import { deleteConnection } from "#/workflows/connection/delete";
import { getConnection } from "#/workflows/connection/get";
import { listConnections } from "#/workflows/connection/list";
import { queryConnections } from "#/workflows/connection/query";
import { updateConnection } from "#/workflows/connection/update";
import { createContact } from "#/workflows/contact/create";
import { deleteContact } from "#/workflows/contact/delete";
import { getContact } from "#/workflows/contact/get";
import { listContacts } from "#/workflows/contact/list";
import { queryContacts } from "#/workflows/contact/query";
import { removeContact } from "#/workflows/contact/remove";
import { updateContact } from "#/workflows/contact/update";
import { createEntity } from "#/workflows/entity/create";
import { deleteEntity } from "#/workflows/entity/delete";
import { getEntity } from "#/workflows/entity/get";
import { listEntities } from "#/workflows/entity/list";
import { queryEntities } from "#/workflows/entity/query";
import { updateEntity } from "#/workflows/entity/update";
import { applyLabel } from "#/workflows/label/apply";
import { listEntitiesByLabel } from "#/workflows/label/by-label/list";
import { createLabel } from "#/workflows/label/create";
import { deleteLabel } from "#/workflows/label/delete";
import { getLabel } from "#/workflows/label/get";
import { listLabels } from "#/workflows/label/list";
import { queryLabels } from "#/workflows/label/query";
import { removeLabel } from "#/workflows/label/remove";
import { updateLabel } from "#/workflows/label/update";
import { createOrgBranch } from "#/workflows/org-branch/create";
import { getOrgBranch } from "#/workflows/org-branch/get";
import { listOrgBranches } from "#/workflows/org-branch/list";
import { queryOrgBranches } from "#/workflows/org-branch/query";
import { getOrgBranchTree } from "#/workflows/org-branch/tree";
import { updateOrgBranch } from "#/workflows/org-branch/update";
import { activatePaymentMethod } from "#/workflows/payment-method/activate";
import { createPaymentMethod } from "#/workflows/payment-method/create";
import { deactivatePaymentMethod } from "#/workflows/payment-method/deactivate";
import { deletePaymentMethod } from "#/workflows/payment-method/delete";
import { getPaymentMethod } from "#/workflows/payment-method/get";
import { listPaymentMethods } from "#/workflows/payment-method/list";
import { setPrimaryPaymentMethod } from "#/workflows/payment-method/primary/set";
import { queryPaymentMethods } from "#/workflows/payment-method/query";
import { updatePaymentMethod } from "#/workflows/payment-method/update";
import { describeQuery } from "#/workflows/query/describe";
import { getSetting } from "#/workflows/settings/get";
import { setSetting } from "#/workflows/settings/set";
import { convertQuantity } from "#/workflows/unit-of-measure/convert";
import { createUnitOfMeasure } from "#/workflows/unit-of-measure/create";
import { deleteUnitOfMeasure } from "#/workflows/unit-of-measure/delete";
import { getUnitOfMeasure } from "#/workflows/unit-of-measure/get";
import { listUnitsOfMeasure } from "#/workflows/unit-of-measure/list";
import { publishUnitOfMeasure } from "#/workflows/unit-of-measure/publish";
import { queryUnitsOfMeasure } from "#/workflows/unit-of-measure/query";
import { retireUnitOfMeasure } from "#/workflows/unit-of-measure/retire";
import { seedUnitsOfMeasure } from "#/workflows/unit-of-measure/seed";
import { setDefaultUnitOfMeasure } from "#/workflows/unit-of-measure/set-default";
import { updateUnitOfMeasure } from "#/workflows/unit-of-measure/update";
import { listUnitOfMeasureVersions } from "#/workflows/unit-of-measure/versions";

export const addresses = {
  create: createAddress,
  delete: deleteAddress,
  get: getAddress,
  list: listAddresses,
  query: queryAddresses,
  update: updateAddress,
} as const;

export const contacts = {
  create: createContact,
  delete: deleteContact,
  get: getContact,
  list: listContacts,
  query: queryContacts,
  remove: removeContact,
  update: updateContact,
} as const;

export const entities = {
  create: createEntity,
  delete: deleteEntity,
  get: getEntity,
  list: listEntities,
  query: queryEntities,
  update: updateEntity,
} as const;

export const orgBranches = {
  create: createOrgBranch,
  get: getOrgBranch,
  list: listOrgBranches,
  query: queryOrgBranches,
  tree: getOrgBranchTree,
  update: updateOrgBranch,
} as const;

export const paymentMethods = {
  activate: activatePaymentMethod,
  create: createPaymentMethod,
  deactivate: deactivatePaymentMethod,
  delete: deletePaymentMethod,
  get: getPaymentMethod,
  list: listPaymentMethods,
  query: queryPaymentMethods,
  setPrimary: setPrimaryPaymentMethod,
  update: updatePaymentMethod,
} as const;

export const settings = {
  get: getSetting,
  set: setSetting,
} as const;

export const unitsOfMeasure = {
  convert: convertQuantity,
  create: createUnitOfMeasure,
  delete: deleteUnitOfMeasure,
  get: getUnitOfMeasure,
  list: listUnitsOfMeasure,
  publish: publishUnitOfMeasure,
  query: queryUnitsOfMeasure,
  retire: retireUnitOfMeasure,
  seed: seedUnitsOfMeasure,
  setDefault: setDefaultUnitOfMeasure,
  update: updateUnitOfMeasure,
  versions: listUnitOfMeasureVersions,
} as const;

export const labels = {
  apply: applyLabel,
  create: createLabel,
  delete: deleteLabel,
  get: getLabel,
  list: listLabels,
  listByLabel: listEntitiesByLabel,
  query: queryLabels,
  remove: removeLabel,
  update: updateLabel,
} as const;

export const connectionActions = {
  check: checkConnection,
  delete: deleteConnection,
  get: getConnection,
  list: listConnections,
  query: queryConnections,
  update: updateConnection,
} as const;

export const query = {
  describe: describeQuery,
} as const;
