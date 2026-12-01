import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { leaveAllocation } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deleteLeaveAllocation = Workflow.name("hr.leave.allocation.delete")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [updated] = await ctx.db
			.update(leaveAllocation)
			.set({ status: "cancelled", updated_at: new Date() })
			.where(eq(leaveAllocation.id, id))
			.returning();
		return updated;
	});
