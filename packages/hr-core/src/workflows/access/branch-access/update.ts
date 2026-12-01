import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { hrUserBranchAccess } from "#/db-schemas";
import { UpdateBranchAccessSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateBranchAccessSchema,
});
export const updateBranchAccess = Workflow.name("hr.access.update-branch-access")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [result] = await ctx.db
			.update(hrUserBranchAccess)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(hrUserBranchAccess.id, id))
			.returning();
		return result ?? null;
	});
