import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { hrUserRole } from "#/db-schemas";

const InputSchema = z.object({
	hrUserId: z.string().min(1, "hrUserId is required"),
});
export const getUserRoles = Workflow.name("hr.access.get-user-roles")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { hrUserId } = input;
		return ctx.db
			.select({
				branchId: hrUserRole.branch_id,
				hrUserId: hrUserRole.hr_user_id,
				id: hrUserRole.id,
				roleId: hrUserRole.role_id,
			})
			.from(hrUserRole)
			.where(eq(hrUserRole.hr_user_id, hrUserId));
	});
