import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { hrUser } from "#/db-schemas";

const InputSchema = z.object({
	employeeId: z.string().min(1, "employeeId is required"),
});
export const getUserByEmployeeId = Workflow.name("hr.access.get-user-by-employee-id")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { employeeId } = input;
		const [record] = await ctx.db
			.select()
			.from(hrUser)
			.where(eq(hrUser.employee_id, employeeId))
			.limit(1);
		return record ?? null;
	});
