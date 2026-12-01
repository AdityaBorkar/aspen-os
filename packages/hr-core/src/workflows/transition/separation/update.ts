import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { employeeSeparation } from "#/db-schemas";
import { UpdateSeparationSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateSeparationSchema,
});
export const updateSeparation = Workflow.name("hr.transition.update-separation")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(employeeSeparation)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(employeeSeparation.id, id))
			.returning();
		return updated;
	});
