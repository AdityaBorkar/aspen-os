import { defineAcl } from "@aspen-os/platform/server";

export const acl = defineAcl({
	PHARMACY: ["CREATE", "DELETE", "READ", "UPDATE"],
});
