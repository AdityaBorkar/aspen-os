import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { leaveBlockList } from "#/db-schemas";
import { UpdateLeaveBlockListSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateLeaveBlockListSchema,
});
export const updateLeaveBlockList = Workflow.name("hr.leave.block-list.update")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(leaveBlockList)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(leaveBlockList.id, id))
			.returning();
		return updated;
	});
