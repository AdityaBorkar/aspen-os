import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { compensatoryLeaveRequest } from "#/db-schemas";
import { UpdateCompensatoryLeaveSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateCompensatoryLeaveSchema,
});
export const updateCompensatoryLeave = Workflow.name("hr.leave.compensatory-leave.update")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(compensatoryLeaveRequest)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(compensatoryLeaveRequest.id, id))
			.returning();
		return updated;
	});
