import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { employeePromotion } from "#/db-schemas";
import { assertUpdated, fetchPromotionById, requireStatus } from "#/workflows/utils";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	rejectedBy: z.string().min(1, "rejectedBy is required"),
	rejectionReason: z.string().min(1, "rejectionReason is required"),
});
export const rejectPromotion = Workflow.name("hr.transition.reject-promotion")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, rejectedBy, rejectionReason } = input;
		const promotion = await fetchPromotionById(ctx.db, id);
		requireStatus(promotion, "pending", `Promotion "${id}"`);
		const [updated] = await ctx.db
			.update(employeePromotion)
			.set({
				rejected_at: new Date(),
				rejected_by: rejectedBy,
				rejection_reason: rejectionReason,
				status: "rejected",
				updated_at: new Date(),
			})
			.where(eq(employeePromotion.id, id))
			.returning();
		return assertUpdated(updated, `Promotion "${id}"`);
	});
