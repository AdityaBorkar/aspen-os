import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { shiftSchedule } from "#/db-schemas";
import { UpdateShiftScheduleSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateShiftScheduleSchema,
});
export const updateShiftSchedule = Workflow.name("hr.shift.schedule.update")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(shiftSchedule)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(shiftSchedule.id, id))
			.returning();
		return updated;
	});
