import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { leaveType } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deleteLeaveType = Workflow.name("hr.leave.type.delete")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [updated] = await ctx.db
			.update(leaveType)
			.set({ is_active: false, updated_at: new Date() })
			.where(eq(leaveType.id, id))
			.returning();
		return updated;
	});
