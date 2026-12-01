import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { employeeTransfer } from "#/db-schemas";
import { UpdateTransferSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateTransferSchema,
});
export const updateTransfer = Workflow.name("hr.transition.update-transfer")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(employeeTransfer)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(employeeTransfer.id, id))
			.returning();
		return updated;
	});
