import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { shiftAssignment } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deleteShiftAssignment = Workflow.name("hr.shift.assignment.delete")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [deleted] = await ctx.db
			.delete(shiftAssignment)
			.where(eq(shiftAssignment.id, id))
			.returning();
		return deleted;
	});
