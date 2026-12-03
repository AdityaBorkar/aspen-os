import { defineAcl } from "@aspen-os/platform/server";

export const acl = defineAcl({
	DIAGNOSTICS: ["AUTHORIZE", "CREATE", "DELETE", "READ", "UPDATE"],
});
