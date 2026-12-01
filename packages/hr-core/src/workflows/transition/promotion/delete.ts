import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { employeePromotion } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deletePromotion = Workflow.name("hr.transition.delete-promotion")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [deleted] = await ctx.db
			.delete(employeePromotion)
			.where(eq(employeePromotion.id, id))
			.returning();
		return deleted;
	});
