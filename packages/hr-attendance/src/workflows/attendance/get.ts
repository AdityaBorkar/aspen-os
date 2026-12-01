import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { attendance } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const getAttendance = Workflow.name("hr.attendance.get")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [result] = await ctx.db.select().from(attendance).where(eq(attendance.id, id)).limit(1);
		if (!result) {
			throw new Error(`Attendance with id "${id}" not found.`);
		}
		return result;
	});
