import { Workflow } from "@aspen-os/platform/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { hrRolePermission } from "#/db-schemas";

const InputSchema = z.object({
	permissionId: z.string().min(1, "permissionId is required"),
	roleId: z.string().min(1, "roleId is required"),
});
export const removePermissionFromRole = Workflow.name("hr.access.remove-permission-from-role")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { roleId, permissionId } = input;
		await ctx.db
			.delete(hrRolePermission)
			.where(
				and(eq(hrRolePermission.role_id, roleId), eq(hrRolePermission.permission_id, permissionId)),
			);
	});
