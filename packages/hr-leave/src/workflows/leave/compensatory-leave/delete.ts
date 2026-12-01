import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { compensatoryLeaveRequest } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deleteCompensatoryLeave = Workflow.name("hr.leave.compensatory-leave.delete")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [deleted] = await ctx.db
			.delete(compensatoryLeaveRequest)
			.where(eq(compensatoryLeaveRequest.id, id))
			.returning();
		return deleted;
	});
