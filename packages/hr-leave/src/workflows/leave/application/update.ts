import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { leaveApplication } from "#/db-schemas";
import { UpdateLeaveApplicationSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateLeaveApplicationSchema,
});
export const updateLeaveApplication = Workflow.name("hr.leave.application.update")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(leaveApplication)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(leaveApplication.id, id))
			.returning();
		return updated;
	});
