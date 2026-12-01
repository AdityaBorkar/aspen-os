import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { holiday } from "#/db-schemas";

const InputSchema = z.object({
	holidayListId: z.string().min(1, "holidayListId is required"),
});
export const listHolidaysByList = Workflow.name("hr.config.holiday.list-by-list")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { holidayListId } = input;
		return ctx.db.select().from(holiday).where(eq(holiday.holiday_list_id, holidayListId));
	});
