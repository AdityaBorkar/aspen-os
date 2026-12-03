import { defineAcl } from "@aspen-os/platform/server";
import type { ModuleDefs } from "@aspen-os/platform/server";

import { control_plane_schemas, tenant_schemas } from "#/db-schemas";

const acl = defineAcl({
	contractor: ["create", "delete", "read", "update"],
	organization: ["create", "delete", "read", "update"],
	storage: ["create", "read"],
	user: ["create", "delete", "read", "update"],
});

export const defs: ModuleDefs = {
	auth: { acl },
	db: { control_plane_schemas, tenant_schemas },
};
