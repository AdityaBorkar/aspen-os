import { defineAcl } from "@aspen-os/platform/server";

export const acl = defineAcl({
	organization: ["create", "delete", "read", "update"],
	platformUser: ["create", "delete", "read", "update"],
	serviceProvider: ["create", "delete", "read", "update"],
	storage: ["create", "read"],
	tenant: ["create", "delete", "read", "update"],
});
