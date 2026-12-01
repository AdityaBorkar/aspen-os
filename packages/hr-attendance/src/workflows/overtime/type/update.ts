import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { overtimeType } from "#/db-schemas";
import { UpdateOvertimeTypeSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateOvertimeTypeSchema,
});
export const updateOvertimeType = Workflow.name("hr.overtime.type.update")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(overtimeType)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(overtimeType.id, id))
			.returning();
		return updated;
	});
