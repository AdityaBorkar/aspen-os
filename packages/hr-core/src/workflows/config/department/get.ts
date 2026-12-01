import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { department } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const getDepartmentById = Workflow.name("hr.config.department.get")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [result] = await ctx.db.select().from(department).where(eq(department.id, id)).limit(1);
		if (!result) {
			throw new Error(`Department with id "${id}" not found.`);
		}
		return result;
	});
