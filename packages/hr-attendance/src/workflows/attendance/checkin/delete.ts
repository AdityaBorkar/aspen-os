import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { employeeCheckin } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deleteCheckin = Workflow.name("hr.attendance.checkin.delete")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [deleted] = await ctx.db
			.delete(employeeCheckin)
			.where(eq(employeeCheckin.id, id))
			.returning();
		return deleted;
	});
