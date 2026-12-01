import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { employeeTransfer } from "#/db-schemas";
import { assertUpdated, fetchTransferById, requireStatus } from "#/workflows/utils";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	rejectedBy: z.string().min(1, "rejectedBy is required"),
	rejectionReason: z.string().min(1, "rejectionReason is required"),
});
export const rejectTransfer = Workflow.name("hr.transition.reject-transfer")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, rejectedBy, rejectionReason } = input;
		const transfer = await fetchTransferById(ctx.db, id);
		requireStatus(transfer, "pending", `Transfer "${id}"`);
		const [updated] = await ctx.db
			.update(employeeTransfer)
			.set({
				rejected_at: new Date(),
				rejected_by: rejectedBy,
				rejection_reason: rejectionReason,
				status: "rejected",
				updated_at: new Date(),
			})
			.where(eq(employeeTransfer.id, id))
			.returning();
		return assertUpdated(updated, `Transfer "${id}"`);
	});
