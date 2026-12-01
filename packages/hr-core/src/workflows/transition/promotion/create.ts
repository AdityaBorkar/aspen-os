import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { employeePromotion } from "#/db-schemas";
import { CreatePromotionSchema } from "#/types";

const InputSchema = z.object({
	input: CreatePromotionSchema,
});
export const createPromotion = Workflow.name("hr.transition.create-promotion")
	.input(InputSchema)
	.handler(async ({ input }, ctx) => {
		const parsed = input;
		const [result] = await ctx.db
			.insert(employeePromotion)
			.values({
				current_department: parsed.currentDepartment ?? null,
				effective_date: parsed.effectiveDate,
				employee_id: parsed.employeeId,
				new_department: parsed.newDepartment ?? null,
				reason: parsed.reason ?? null,
				salary_revision: parsed.salaryRevision ?? null,
			})
			.returning();
		return result;
	});
