import { defineAcl } from "@aspen-os/platform/server";

export const acl = defineAcl({
	DASHBOARD: ["CREATE", "READ", "UPDATE", "DELETE", "DUPLICATE", "EXPORT", "IMPORT"],
	DRAFT: [
		"CREATE",
		"READ",
		"UPDATE",
		"DELETE",
		"TRASH",
		"RESTORE",
		"PUBLISH",
		"SUBMIT",
		"APPROVE",
		"REJECT",
		"REOPEN",
		"DUPLICATE",
		"COMMENT",
	],
	DRAFT_COMMENT: ["CREATE", "READ", "DELETE"],
	FILTER_VIEW: ["CREATE", "DELETE", "DUPLICATE", "READ", "SET_DEFAULT", "UPDATE"],
	PIN: ["CREATE", "READ", "DELETE"],
	RECENT: ["READ", "TOUCH"],
	SCHEDULE: ["CREATE", "READ", "UPDATE", "DELETE", "PAUSE", "RESUME", "MARK_RUN"],
	SEARCH: ["READ"],
	WIDGET: ["CREATE", "READ", "UPDATE", "DELETE", "REFRESH"],
});
