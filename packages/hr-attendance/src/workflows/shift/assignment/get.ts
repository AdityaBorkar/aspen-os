import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { shiftAssignment } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const getShiftAssignment = Workflow.name("hr.shift.assignment.get")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [result] = await ctx.db
			.select()
			.from(shiftAssignment)
			.where(eq(shiftAssignment.id, id))
			.limit(1);
		if (!result) {
			throw new Error(`Shift assignment with id "${id}" not found.`);
		}
		return result;
	});
