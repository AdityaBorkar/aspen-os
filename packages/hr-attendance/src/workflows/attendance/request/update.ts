import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { attendanceRequest } from "#/db-schemas";
import { UpdateAttendanceRequestSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateAttendanceRequestSchema,
});
export const updateAttendanceRequest = Workflow.name("hr.attendance.request.update")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(attendanceRequest)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(attendanceRequest.id, id))
			.returning();
		return updated;
	});
