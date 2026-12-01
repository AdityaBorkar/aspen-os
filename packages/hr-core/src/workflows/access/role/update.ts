import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { hrRole } from "#/db-schemas";
import { UpdateHrRoleSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateHrRoleSchema,
});
export const updateRole = Workflow.name("hr.access.update-role")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [result] = await ctx.db
			.update(hrRole)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(hrRole.id, id))
			.returning();
		return result ?? null;
	});
