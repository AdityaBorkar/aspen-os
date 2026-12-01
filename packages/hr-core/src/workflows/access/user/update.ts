import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { hrUser } from "#/db-schemas";
import { UpdateHrUserSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateHrUserSchema,
});
export const updateUser = Workflow.name("hr.access.update-user")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [result] = await ctx.db
			.update(hrUser)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(hrUser.id, id))
			.returning();
		return result ?? null;
	});
