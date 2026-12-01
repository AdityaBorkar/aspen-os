import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { leaveBlockList } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deleteLeaveBlockList = Workflow.name("hr.leave.block-list.delete")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [deleted] = await ctx.db
			.delete(leaveBlockList)
			.where(eq(leaveBlockList.id, id))
			.returning();
		return deleted;
	});
