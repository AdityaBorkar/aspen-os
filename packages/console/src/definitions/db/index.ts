import { organizations, users } from "@aspen-os/platform/server/db-schemas";

import { contractor } from "#/definitions/db/contractor";
import { organizationCompanion, organizationStatusEnum } from "#/definitions/db/organization";

export { contractor } from "#/definitions/db/contractor";
export { organizationCompanion, organizationStatusEnum } from "#/definitions/db/organization";
export { organizations, users };

export const control_plane_schemas = {
	contractor,
	organizationCompanion,
	organizationStatusEnum,
} as const;

export const tenant_schemas = {} as const;
