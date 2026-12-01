import { Workflow } from "@aspen-os/platform/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { employee } from "#/db-schemas";
import { buildEmployeeTree } from "#/workflows/utils";

const ChartFiltersSchema = z.object({
	branch: z.optional(z.string()),
	department: z.optional(z.string()),
});
const InputSchema = z.object({
	company: z.optional(z.string().min(1, "company is required")),
	filters: z.optional(ChartFiltersSchema),
});
export const getOrganizationalChart = Workflow.name("hr.employee.get-organizational-chart")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { company, filters } = input;
		const conditions = [eq(employee.status, "active")];
		if (company) {
			conditions.push(eq(employee.company, company));
		}
		if (filters?.department) {
			conditions.push(eq(employee.department, filters.department));
		}
		if (filters?.branch) {
			conditions.push(eq(employee.branch, filters.branch));
		}
		const rows = await ctx.db
			.select({
				department: employee.department,
				firstName: employee.first_name,
				id: employee.id,
				image: employee.image,
				lastName: employee.last_name,
				reportsTo: employee.reports_to,
			})
			.from(employee)
			.where(and(...conditions));
		return buildEmployeeTree(rows, null);
	});
