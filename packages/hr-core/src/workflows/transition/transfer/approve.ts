import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { employeeTransfer } from "#/db-schemas";
import { assertUpdated, fetchTransferById, requireStatus } from "#/workflows/utils";

const InputSchema = z.object({
	approvedBy: z.string().min(1, "approvedBy is required"),
	id: z.string().min(1, "id is required"),
});
export const approveTransfer = Workflow.name("hr.transition.approve-transfer")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, approvedBy } = input;
		const existing = await fetchTransferById(ctx.db, id);
		requireStatus(existing, "pending", `Transfer "${id}"`);
		const [updated] = await ctx.db
			.update(employeeTransfer)
			.set({
				approved_at: new Date(),
				approved_by: approvedBy,
				status: "approved",
				updated_at: new Date(),
			})
			.where(eq(employeeTransfer.id, id))
			.returning();
		const transfer = assertUpdated(updated, `Transfer "${id}"`);
		return transfer;
	});
