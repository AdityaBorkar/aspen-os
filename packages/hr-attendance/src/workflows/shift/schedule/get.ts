import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { shiftSchedule } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const getShiftSchedule = Workflow.name("hr.shift.schedule.get")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [result] = await ctx.db
			.select()
			.from(shiftSchedule)
			.where(eq(shiftSchedule.id, id))
			.limit(1);
		if (!result) {
			throw new Error(`Shift schedule with id "${id}" not found.`);
		}
		return result;
	});
