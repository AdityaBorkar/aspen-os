import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { shiftRequest } from "#/db-schemas";
import { assertUpdated, fetchShiftRequest, requireStatus } from "#/workflows/utils";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	rejectedBy: z.string().min(1, "rejectedBy is required"),
	rejectionReason: z.string().min(1, "rejectionReason is required"),
});
export const rejectShiftRequest = Workflow.name("hr.shift.request.reject")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, rejectedBy, rejectionReason } = input;
		const request = await fetchShiftRequest(ctx.db, id);
		requireStatus(request, "pending", `Shift request "${id}"`);
		const [updated] = await ctx.db
			.update(shiftRequest)
			.set({
				rejected_at: new Date(),
				rejected_by: rejectedBy,
				rejection_reason: rejectionReason,
				status: "rejected",
				updated_at: new Date(),
			})
			.where(eq(shiftRequest.id, id))
			.returning();
		return assertUpdated(updated, `Shift request "${id}"`);
	});
