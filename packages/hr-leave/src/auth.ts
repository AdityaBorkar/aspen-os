import { defineAcl } from "@aspen-os/platform/server";

export const acl = defineAcl({
	CONFIG: ["CREATE", "DELETE", "READ", "UPDATE"],
	LEAVE: ["APPROVE", "CREATE", "READ", "REJECT", "UPDATE"],
});
