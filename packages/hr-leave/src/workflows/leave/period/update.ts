import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { leavePeriod } from "#/db-schemas";
import { UpdateLeavePeriodSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateLeavePeriodSchema,
});
export const updateLeavePeriod = Workflow.name("hr.leave.period.update")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(leavePeriod)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(leavePeriod.id, id))
			.returning();
		return updated;
	});
