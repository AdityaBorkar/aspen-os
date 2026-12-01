import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { hrUser } from "#/db-schemas";
import { CreateHrUserSchema } from "#/types";

const InputSchema = z.object({
	input: CreateHrUserSchema,
});
export const createUser = Workflow.name("hr.access.create-user")
	.input(InputSchema)
	.handler(async ({ input }, ctx) => {
		const parsed = input;
		const [result] = await ctx.db
			.insert(hrUser)
			.values({
				employee_id: parsed.employeeId,
				is_active: parsed.isActive,
				user_id: parsed.userId,
			})
			.returning();
		return result;
	});
