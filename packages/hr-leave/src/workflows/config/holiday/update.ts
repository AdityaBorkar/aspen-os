import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { holiday } from "#/db-schemas";
import { UpdateHolidaySchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateHolidaySchema,
});
export const updateHoliday = Workflow.name("hr.config.holiday.update")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(holiday)
			.set(parsed)
			.where(eq(holiday.id, id))
			.returning();
		return updated;
	});
