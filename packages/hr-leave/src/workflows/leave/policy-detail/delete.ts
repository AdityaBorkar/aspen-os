import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { leavePolicyDetail } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deleteLeavePolicyDetail = Workflow.name("hr.leave.policy-detail.delete")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [deleted] = await ctx.db
			.delete(leavePolicyDetail)
			.where(eq(leavePolicyDetail.id, id))
			.returning();
		return deleted;
	});
