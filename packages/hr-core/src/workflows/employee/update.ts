import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { employee } from "#/db-schemas";
import { UpdateEmployeeSchema } from "#/types";
import { ensureEmployeeIdUnique } from "#/workflows/utils";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateEmployeeSchema,
});
export const update = Workflow.name("hr.employee.update")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		if (parsed.employeeId !== undefined) {
			await ensureEmployeeIdUnique(ctx.db, parsed.employeeId, id);
		}
		const [updated] = await ctx.db
			.update(employee)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(employee.id, id))
			.returning();
		return updated;
	});
