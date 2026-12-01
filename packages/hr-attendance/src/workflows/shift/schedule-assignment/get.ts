import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { shiftScheduleAssignment } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const getShiftScheduleAssignment = Workflow.name("hr.shift.schedule-assignment.get")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [result] = await ctx.db
			.select()
			.from(shiftScheduleAssignment)
			.where(eq(shiftScheduleAssignment.id, id))
			.limit(1);
		if (!result) {
			throw new Error(`Shift schedule assignment with id "${id}" not found.`);
		}
		return result;
	});
