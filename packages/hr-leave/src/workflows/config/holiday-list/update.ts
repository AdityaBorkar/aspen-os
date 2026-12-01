import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { holidayList } from "#/db-schemas";
import { UpdateHolidayListSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateHolidayListSchema,
});
export const updateHolidayList = Workflow.name("hr.config.holiday-list.update")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(holidayList)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(holidayList.id, id))
			.returning();
		return updated;
	});
