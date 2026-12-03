import { defineAcl } from "@aspen-os/platform/server";

export const acl = defineAcl({
	contractor: ["create", "delete", "read", "update"],
	organization: ["create", "delete", "read", "update"],
	storage: ["create", "read"],
	user: ["create", "delete", "read", "update"],
});
