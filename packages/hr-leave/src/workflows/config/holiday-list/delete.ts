import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { holidayList } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deleteHolidayList = Workflow.name("hr.config.holiday-list.delete")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [updated] = await ctx.db
			.update(holidayList)
			.set({ is_active: false, updated_at: new Date() })
			.where(eq(holidayList.id, id))
			.returning();
		return updated;
	});
