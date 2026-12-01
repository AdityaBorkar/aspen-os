import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { leavePolicyAssignment } from "#/db-schemas";
import { UpdateLeavePolicyAssignmentSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateLeavePolicyAssignmentSchema,
});
export const updateLeavePolicyAssignment = Workflow.name("hr.leave.policy-assignment.update")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(leavePolicyAssignment)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(leavePolicyAssignment.id, id))
			.returning();
		return updated;
	});
