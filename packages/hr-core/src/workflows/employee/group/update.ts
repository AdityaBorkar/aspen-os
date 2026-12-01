import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { employeeGroup } from "#/db-schemas";
import { UpdateEmployeeGroupSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateEmployeeGroupSchema,
});
export const updateGroup = Workflow.name("hr.employee.update-group")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(employeeGroup)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(employeeGroup.id, id))
			.returning();
		return updated;
	});
