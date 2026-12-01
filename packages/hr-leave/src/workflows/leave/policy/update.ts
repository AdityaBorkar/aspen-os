import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { leavePolicy } from "#/db-schemas";
import { UpdateLeavePolicySchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateLeavePolicySchema,
});
export const updateLeavePolicy = Workflow.name("hr.leave.policy.update")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(leavePolicy)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(leavePolicy.id, id))
			.returning();
		return updated;
	});
