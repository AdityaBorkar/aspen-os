import { Workflow } from "@aspen-os/platform/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { shiftRequest } from "#/db-schemas";
import { ShiftRequestFiltersSchema } from "#/types";

const InputSchema = z.object({
	filters: z.optional(ShiftRequestFiltersSchema).default({}),
});
export const listShiftRequests = Workflow.name("hr.shift.request.list")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { filters } = input;
		const parsed = filters;
		const conditions = [];
		if (parsed.employeeId) {
			conditions.push(eq(shiftRequest.employee_id, parsed.employeeId));
		}
		if (parsed.status) {
			conditions.push(eq(shiftRequest.status, parsed.status));
		}
		const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
		return ctx.db.select().from(shiftRequest).where(whereClause);
	});
