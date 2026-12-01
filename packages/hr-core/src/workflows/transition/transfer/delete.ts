import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { employeeTransfer } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deleteTransfer = Workflow.name("hr.transition.delete-transfer")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [deleted] = await ctx.db
			.delete(employeeTransfer)
			.where(eq(employeeTransfer.id, id))
			.returning();
		return deleted;
	});
