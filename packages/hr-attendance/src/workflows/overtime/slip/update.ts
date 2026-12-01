import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { overtimeSlip } from "#/db-schemas";
import { UpdateOvertimeSlipSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateOvertimeSlipSchema,
});
export const updateOvertimeSlip = Workflow.name("hr.overtime.slip.update")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(overtimeSlip)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(overtimeSlip.id, id))
			.returning();
		return updated;
	});
