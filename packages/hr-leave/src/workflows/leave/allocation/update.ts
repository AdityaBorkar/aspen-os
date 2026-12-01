import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { leaveAllocation } from "#/db-schemas";
import { UpdateLeaveAllocationSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateLeaveAllocationSchema,
});
export const updateLeaveAllocation = Workflow.name("hr.leave.allocation.update")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(leaveAllocation)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(leaveAllocation.id, id))
			.returning();
		return updated;
	});
