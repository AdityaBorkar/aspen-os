import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { hrUserBranchAccess } from "#/db-schemas";

const InputSchema = z.object({
	hrUserId: z.string().min(1, "hrUserId is required"),
});
export const getUserBranches = Workflow.name("hr.access.get-user-branches")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { hrUserId } = input;
		const records = await ctx.db
			.select({
				accessLevel: hrUserBranchAccess.access_level,
				branchId: hrUserBranchAccess.branch_id,
				id: hrUserBranchAccess.id,
			})
			.from(hrUserBranchAccess)
			.where(eq(hrUserBranchAccess.hr_user_id, hrUserId));
		return records;
	});
