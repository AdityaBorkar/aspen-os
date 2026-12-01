import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { leaveEncashment } from "#/db-schemas";
import { assertUpdated, fetchLeaveEncashment, requireStatus } from "#/workflows/fetch";

const InputSchema = z.object({
	approvedBy: z.string().min(1, "approvedBy is required"),
	id: z.string().min(1, "id is required"),
});
export const approveLeaveEncashment = Workflow.name("hr.leave.encashment.approve")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, approvedBy } = input;
		const encashment = await fetchLeaveEncashment(ctx.db, id);
		requireStatus(encashment, "pending", `Leave encashment "${id}"`);
		const [updated] = await ctx.db
			.update(leaveEncashment)
			.set({
				approved_at: new Date(),
				approved_by: approvedBy,
				status: "approved",
				updated_at: new Date(),
			})
			.where(eq(leaveEncashment.id, id))
			.returning();
		return assertUpdated(updated, `Leave encashment "${id}"`);
	});
