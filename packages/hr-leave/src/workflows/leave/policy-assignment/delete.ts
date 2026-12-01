import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { leavePolicyAssignment } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deleteLeavePolicyAssignment = Workflow.name("hr.leave.policy-assignment.delete")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [deleted] = await ctx.db
			.delete(leavePolicyAssignment)
			.where(eq(leavePolicyAssignment.id, id))
			.returning();
		return deleted;
	});
