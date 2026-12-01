import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { leaveType } from "#/db-schemas";
import { UpdateLeaveTypeSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateLeaveTypeSchema,
});
export const updateLeaveType = Workflow.name("hr.leave.type.update")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(leaveType)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(leaveType.id, id))
			.returning();
		return updated;
	});
