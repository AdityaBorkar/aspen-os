import { Workflow } from "@aspen-os/platform/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { employeePromotion } from "#/db-schemas";
import { PromotionFiltersSchema } from "#/types";

const InputSchema = z.object({
	filters: z.optional(PromotionFiltersSchema).default({}),
});
export const listPromotions = Workflow.name("hr.transition.list-promotions")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { filters } = input;
		const parsed = filters;
		const conditions = [];
		if (parsed.employeeId) {
			conditions.push(eq(employeePromotion.employee_id, parsed.employeeId));
		}
		if (parsed.status) {
			conditions.push(eq(employeePromotion.status, parsed.status));
		}
		const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
		return ctx.db.select().from(employeePromotion).where(whereClause);
	});
