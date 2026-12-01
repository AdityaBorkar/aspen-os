import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { shiftAssignment } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deactivateShiftAssignment = Workflow.name("hr.shift.assignment.deactivate")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [updated] = await ctx.db
			.update(shiftAssignment)
			.set({ status: "inactive", updated_at: new Date() })
			.where(eq(shiftAssignment.id, id))
			.returning();
		return updated;
	});
