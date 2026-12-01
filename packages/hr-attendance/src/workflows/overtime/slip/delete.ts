import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { overtimeSlip } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deleteOvertimeSlip = Workflow.name("hr.overtime.slip.delete")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [deleted] = await ctx.db.delete(overtimeSlip).where(eq(overtimeSlip.id, id)).returning();
		return deleted;
	});
