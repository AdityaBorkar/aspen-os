import { Workflow } from "@aspen-os/platform/server";
import { and, eq, isNull, or } from "drizzle-orm";
import { z } from "zod";

import { hrUserRole } from "#/db-schemas";

const InputSchema = z.object({
	branchId: z.string().min(1, "branchId is required"),
	hrUserId: z.string().min(1, "hrUserId is required"),
});
export const getUserRolesForBranch = Workflow.name("hr.access.get-user-roles-for-branch")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { hrUserId, branchId } = input;
		return ctx.db
			.select({
				branchId: hrUserRole.branch_id,
				hrUserId: hrUserRole.hr_user_id,
				id: hrUserRole.id,
				roleId: hrUserRole.role_id,
			})
			.from(hrUserRole)
			.where(
				and(
					eq(hrUserRole.hr_user_id, hrUserId),
					or(isNull(hrUserRole.branch_id), eq(hrUserRole.branch_id, branchId)),
				),
			);
	});
