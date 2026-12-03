import { defineAcl } from "@aspen-os/platform/server";

export const acl = defineAcl({
	ATTENDANCE: ["APPROVE", "CREATE", "READ", "REJECT", "UPDATE"],
	OVERTIME: ["APPROVE", "CREATE", "READ", "REJECT", "UPDATE"],
	SHIFT: ["APPROVE", "CREATE", "READ", "REJECT", "UPDATE"],
});
