import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { compensatoryLeaveRequest } from "#/db-schemas";
import { assertUpdated, fetchCompensatoryLeave, requireStatus } from "#/workflows/fetch";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	rejectedBy: z.string().min(1, "rejectedBy is required"),
	rejectionReason: z.string().min(1, "rejectionReason is required"),
});
export const rejectCompensatoryLeave = Workflow.name("hr.leave.compensatory-leave.reject")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, rejectedBy, rejectionReason } = input;
		const request = await fetchCompensatoryLeave(ctx.db, id);
		requireStatus(request, "pending", `Compensatory leave request "${id}"`);
		const [updated] = await ctx.db
			.update(compensatoryLeaveRequest)
			.set({
				rejected_at: new Date(),
				rejected_by: rejectedBy,
				rejection_reason: rejectionReason,
				status: "rejected",
				updated_at: new Date(),
			})
			.where(eq(compensatoryLeaveRequest.id, id))
			.returning();
		return assertUpdated(updated, `Compensatory leave request "${id}"`);
	});
