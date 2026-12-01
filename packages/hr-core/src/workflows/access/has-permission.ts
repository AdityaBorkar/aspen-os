import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { getUserPermissionsUtil } from "#/workflows/utils";

const InputSchema = z.object({
	action: z.string().min(1, "action is required"),
	branchId: z.optional(z.string().min(1, "branchId is required")),
	hrUserId: z.string().min(1, "hrUserId is required"),
	module: z.string().min(1, "module is required"),
});
export const hasPermission = Workflow.name("hr.access.has-permission")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { hrUserId, module, action, branchId } = input;
		const permissions = await getUserPermissionsUtil(ctx.db, hrUserId, branchId);
		return permissions.some(
			(permission) => permission.module === module && permission.action === action,
		);
	});
