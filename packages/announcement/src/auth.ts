import { defineAcl } from "@aspen-os/platform/server";

export const acl = defineAcl({
	ANNOUNCEMENT: ["ARCHIVE", "CREATE", "DELETE", "PUBLISH", "READ", "UPDATE"],
});
