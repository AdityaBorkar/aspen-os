import { defineAcl } from "@aspen-os/platform/server";

export const acl = defineAcl({
	NOTE: ["CREATE", "READ", "UPDATE", "DELETE"],
});
