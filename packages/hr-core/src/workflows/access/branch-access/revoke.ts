import { Workflow } from "@aspen-os/platform/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { hrUserBranchAccess } from "#/db-schemas";

const InputSchema = z.object({
	branchId: z.string().min(1, "branchId is required"),
	hrUserId: z.string().min(1, "hrUserId is required"),
});
export const revokeBranchAccess = Workflow.name("hr.access.revoke-branch-access")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { hrUserId, branchId } = input;
		await ctx.db
			.delete(hrUserBranchAccess)
			.where(
				and(
					eq(hrUserBranchAccess.hr_user_id, hrUserId),
					eq(hrUserBranchAccess.branch_id, branchId),
				),
			);
	});
