import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { shiftScheduleAssignment } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deleteShiftScheduleAssignment = Workflow.name("hr.shift.schedule-assignment.delete")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [deleted] = await ctx.db
			.delete(shiftScheduleAssignment)
			.where(eq(shiftScheduleAssignment.id, id))
			.returning();
		return deleted;
	});
