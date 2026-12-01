import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { overtimeType } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deleteOvertimeType = Workflow.name("hr.overtime.type.delete")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [updated] = await ctx.db
			.update(overtimeType)
			.set({ is_active: false, updated_at: new Date() })
			.where(eq(overtimeType.id, id))
			.returning();
		return updated;
	});
