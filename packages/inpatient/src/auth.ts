import { defineAcl } from "@aspen-os/platform/server";

export const acl = defineAcl({
	NURSING: ["CREATE", "DELETE", "READ", "UPDATE"],
	RESIDENT: ["CREATE", "DELETE", "READ", "UPDATE"],
});
