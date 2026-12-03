import { defineAcl } from "@aspen-os/platform/server";

export const acl = defineAcl({
	ATTENDEE: ["CREATE", "READ", "UPDATE", "DELETE"],
	EVENT: ["CANCEL", "CREATE", "READ", "UPDATE", "DELETE"],
	REMINDER: ["CREATE", "PROCESS", "READ", "UPDATE", "DELETE"],
});
