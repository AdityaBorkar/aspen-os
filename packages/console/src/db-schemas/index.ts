import { organizations, users } from "@aspen-os/platform/server/db-schemas";

import { contractor } from "#/db-schemas/contractor";
import { managedOrganization, tenantStatusEnum } from "#/db-schemas/organization";

export { contractor } from "#/db-schemas/contractor";
export { managedOrganization, tenantStatusEnum } from "#/db-schemas/organization";
export { organizations, users };

export const control_plane_schemas = {
	contractor,
	managedOrganization,
	tenantStatusEnum,
} as const;

export const tenant_schemas = {} as const;
