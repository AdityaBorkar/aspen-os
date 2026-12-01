import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { employeePromotion } from "#/db-schemas";
import { UpdatePromotionSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdatePromotionSchema,
});
export const updatePromotion = Workflow.name("hr.transition.update-promotion")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(employeePromotion)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(employeePromotion.id, id))
			.returning();
		return updated;
	});
