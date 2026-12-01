import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { leaveEncashment } from "#/db-schemas";
import { UpdateLeaveEncashmentSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateLeaveEncashmentSchema,
});
export const updateLeaveEncashment = Workflow.name("hr.leave.encashment.update")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(leaveEncashment)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(leaveEncashment.id, id))
			.returning();
		return updated;
	});
