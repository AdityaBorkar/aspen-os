import { defineAcl } from "@aspen-os/platform/server";

export const acl = defineAcl({
	ALLOPATHY: ["CREATE", "DELETE", "READ", "UPDATE"],
	AYUSH: ["CREATE", "DELETE", "READ", "UPDATE"],
	DENTAL: ["CREATE", "DELETE", "READ", "UPDATE"],
	PSYCH: ["CREATE", "DELETE", "OVERRIDE", "READ", "UPDATE"],
	REHAB: ["CREATE", "DELETE", "READ", "UPDATE"],
});
