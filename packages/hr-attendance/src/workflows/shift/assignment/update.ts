import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { shiftAssignment } from "#/db-schemas";
import { UpdateShiftAssignmentSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateShiftAssignmentSchema,
});
export const updateShiftAssignment = Workflow.name("hr.shift.assignment.update")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(shiftAssignment)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(shiftAssignment.id, id))
			.returning();
		return updated;
	});
