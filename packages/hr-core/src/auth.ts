import { defineAcl } from "@aspen-os/platform/server";

export const acl = defineAcl({
	CONFIG: ["CREATE", "DELETE", "READ", "UPDATE"],
	EMPLOYEE: ["CREATE", "DELETE", "READ", "UPDATE"],
	HR_PERMISSION: ["CREATE", "DELETE", "READ", "UPDATE"],
	HR_ROLE: ["CREATE", "DELETE", "READ", "UPDATE"],
	HR_USER: ["CREATE", "DELETE", "READ", "UPDATE"],
	PAYROLL: ["READ"],
	TRANSITION: ["APPROVE", "CREATE", "READ", "REJECT", "UPDATE"],
});
