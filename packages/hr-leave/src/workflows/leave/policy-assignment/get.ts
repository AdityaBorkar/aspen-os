import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { leavePolicyAssignment } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const getLeavePolicyAssignment = Workflow.name("hr.leave.policy-assignment.get")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [result] = await ctx.db
			.select()
			.from(leavePolicyAssignment)
			.where(eq(leavePolicyAssignment.id, id))
			.limit(1);
		if (!result) {
			throw new Error(`Leave policy assignment with id "${id}" not found.`);
		}
		return result;
	});
