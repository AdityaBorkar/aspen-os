import { Workflow } from "@aspen-os/platform/server";
import { and, eq, sql } from "drizzle-orm";
import { z } from "zod";

import { overtimeSlip } from "#/db-schemas";
import type { OvertimeSummary } from "#/types";

const InputSchema = z.object({
	employeeId: z.string().min(1, "employeeId is required"),
	fromDate: z.string().min(1, "fromDate is required"),
	toDate: z.string().min(1, "toDate is required"),
});
export const getOvertimeSummary = Workflow.name("hr.overtime.summary.get")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { employeeId, fromDate, toDate } = input;
		const slips = await ctx.db
			.select()
			.from(overtimeSlip)
			.where(
				and(
					eq(overtimeSlip.employee_id, employeeId),
					eq(overtimeSlip.status, "approved"),
					sql`${overtimeSlip.from_date} >= ${fromDate}`,
					sql`${overtimeSlip.to_date} <= ${toDate}`,
				),
			);
		const summary: OvertimeSummary = {
			holidayHours: 0,
			standardHours: 0,
			totalHours: 0,
			weekendHours: 0,
		};
		for (const slip of slips) {
			summary.standardHours += Number.parseFloat(slip.standard_hours);
			summary.holidayHours += Number.parseFloat(slip.holiday_hours);
			summary.weekendHours += Number.parseFloat(slip.weekend_hours);
			summary.totalHours += Number.parseFloat(slip.total_overtime_hours);
		}
		return summary;
	});
