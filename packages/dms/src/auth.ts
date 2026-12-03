import { defineAcl } from "@aspen-os/platform/server";

export const acl = defineAcl({
	CLASS: ["ARCHIVE", "CREATE", "READ", "UPDATE"],
	CLASS_FIELD: ["CREATE", "DEACTIVATE", "READ", "UPDATE"],
	FILE: ["CLASSIFY", "CREATE", "DELETE", "DOWNLOAD", "READ", "RESTORE", "UPDATE"],
	FOLDER: ["CREATE", "DELETE", "READ", "UPDATE"],
	LABEL: ["CREATE", "DELETE", "READ", "UPDATE"],
	LEGAL_HOLD: ["CREATE", "READ"],
	PUBLIC_LINK: ["CREATE", "DELETE", "READ", "UPDATE"],
	SETTING: ["READ", "UPDATE"],
	SHARE: ["CREATE", "DELETE", "READ", "UPDATE"],
});
