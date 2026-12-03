import type { ModuleDefs } from "@aspen-os/platform/server";

import { control_plane_schemas, tenant_schemas } from "#/definitions/db";
import { acl } from "./acl";

export const defs: ModuleDefs = {
	auth: { acl },
	db: { control_plane_schemas, tenant_schemas },
};
