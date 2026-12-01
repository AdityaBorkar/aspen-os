import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { employeeCheckin } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const getCheckin = Workflow.name("hr.attendance.checkin.get")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [result] = await ctx.db
			.select()
			.from(employeeCheckin)
			.where(eq(employeeCheckin.id, id))
			.limit(1);
		if (!result) {
			throw new Error(`Checkin with id "${id}" not found.`);
		}
		return result;
	});
