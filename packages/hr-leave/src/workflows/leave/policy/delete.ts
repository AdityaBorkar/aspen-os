import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { leavePolicy, leavePolicyDetail } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deleteLeavePolicy = Workflow.name("hr.leave.policy.delete")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		// Delete policy details first
		await ctx.db.delete(leavePolicyDetail).where(eq(leavePolicyDetail.leave_policy_id, id));
		const [deleted] = await ctx.db.delete(leavePolicy).where(eq(leavePolicy.id, id)).returning();
		return deleted;
	});
