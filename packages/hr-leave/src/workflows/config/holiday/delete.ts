import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { holiday } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deleteHoliday = Workflow.name("hr.config.holiday.delete")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [deleted] = await ctx.db.delete(holiday).where(eq(holiday.id, id)).returning();
		return deleted;
	});
