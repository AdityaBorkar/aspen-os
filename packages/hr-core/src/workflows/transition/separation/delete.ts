import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { employeeSeparation } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deleteSeparation = Workflow.name("hr.transition.delete-separation")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [deleted] = await ctx.db
			.delete(employeeSeparation)
			.where(eq(employeeSeparation.id, id))
			.returning();
		return deleted;
	});
