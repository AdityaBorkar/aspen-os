import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { attendanceRequest } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deleteAttendanceRequest = Workflow.name("hr.attendance.request.delete")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [deleted] = await ctx.db
			.delete(attendanceRequest)
			.where(eq(attendanceRequest.id, id))
			.returning();
		return deleted;
	});
