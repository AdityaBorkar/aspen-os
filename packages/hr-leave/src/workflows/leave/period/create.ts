import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { leavePeriod } from "#/db-schemas";
import { CreateLeavePeriodSchema } from "#/types";

const InputSchema = z.object({
	input: CreateLeavePeriodSchema,
});
export const createLeavePeriod = Workflow.name("hr.leave.period.create")
	.input(InputSchema)
	.handler(async ({ input }, ctx) => {
		const parsed = input;
		const [result] = await ctx.db
			.insert(leavePeriod)
			.values({
				company: parsed.company ?? null,
				end_date: parsed.endDate,
				name: parsed.name,
				start_date: parsed.startDate,
			})
			.returning();
		return result;
	});
