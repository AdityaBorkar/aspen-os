import { Workflow } from "@aspen-os/platform/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { attendanceRequest } from "#/db-schemas";
import { AttendanceRequestFiltersSchema } from "#/types";

const InputSchema = z.object({
	filters: z.optional(AttendanceRequestFiltersSchema).default({}),
});
export const listAttendanceRequests = Workflow.name("hr.attendance.request.list")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { filters } = input;
		const parsed = filters;
		const conditions = [];
		if (parsed.employeeId) {
			conditions.push(eq(attendanceRequest.employee_id, parsed.employeeId));
		}
		if (parsed.status) {
			conditions.push(eq(attendanceRequest.status, parsed.status));
		}
		const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
		return ctx.db.select().from(attendanceRequest).where(whereClause);
	});
