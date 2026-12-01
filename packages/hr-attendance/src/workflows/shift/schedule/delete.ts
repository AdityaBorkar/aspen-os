import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { shiftSchedule } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deleteShiftSchedule = Workflow.name("hr.shift.schedule.delete")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [deleted] = await ctx.db
			.delete(shiftSchedule)
			.where(eq(shiftSchedule.id, id))
			.returning();
		return deleted;
	});
