import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { shiftScheduleAssignment } from "#/db-schemas";
import { UpdateShiftScheduleAssignmentSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateShiftScheduleAssignmentSchema,
});
export const updateShiftScheduleAssignment = Workflow.name("hr.shift.schedule-assignment.update")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(shiftScheduleAssignment)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(shiftScheduleAssignment.id, id))
			.returning();
		return updated;
	});
