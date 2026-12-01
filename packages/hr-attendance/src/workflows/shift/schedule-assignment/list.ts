import { Workflow } from "@aspen-os/platform/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { shiftScheduleAssignment } from "#/db-schemas";

const InputSchema = z.object({
	employeeId: z.optional(z.string().min(1, "employeeId is required")),
});
export const listShiftScheduleAssignments = Workflow.name("hr.shift.schedule-assignment.list")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { employeeId } = input;
		const conditions = [];
		if (employeeId) {
			conditions.push(eq(shiftScheduleAssignment.employee_id, employeeId));
		}
		const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
		return ctx.db.select().from(shiftScheduleAssignment).where(whereClause);
	});
