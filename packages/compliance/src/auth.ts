import { defineAcl } from "@aspen-os/platform/server";

export const acl = defineAcl({
	COMPLIANCE_DOCUMENT: ["ARCHIVE", "CREATE", "DELETE", "READ", "REJECT", "UPDATE", "VERIFY"],
	COMPLIANCE_OBLIGATION: ["ACTIVATE", "CREATE", "DEACTIVATE", "DELETE", "READ", "UPDATE"],
	COMPLIANCE_VERIFICATION_RULE: ["CREATE", "DELETE", "READ", "UPDATE"],
});
