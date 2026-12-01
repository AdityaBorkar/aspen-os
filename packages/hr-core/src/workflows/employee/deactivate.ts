import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { employee } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deactivate = Workflow.name("hr.employee.deactivate")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [updated] = await ctx.db
			.update(employee)
			.set({ status: "inactive", updated_at: new Date() })
			.where(eq(employee.id, id))
			.returning();
		return updated;
	});
