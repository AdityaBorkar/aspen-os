import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { employeeSkillMap } from "#/db-schemas";
import { UpdateSkillMapSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateSkillMapSchema,
});
export const updateSkillMap = Workflow.name("hr.employee.update-skill-map")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(employeeSkillMap)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(employeeSkillMap.id, id))
			.returning();
		return updated;
	});
