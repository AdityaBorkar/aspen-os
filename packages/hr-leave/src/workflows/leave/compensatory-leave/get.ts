import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { compensatoryLeaveRequest } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const getCompensatoryLeave = Workflow.name("hr.leave.compensatory-leave.get")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [result] = await ctx.db
			.select()
			.from(compensatoryLeaveRequest)
			.where(eq(compensatoryLeaveRequest.id, id))
			.limit(1);
		if (!result) {
			throw new Error(`Compensatory leave request with id "${id}" not found.`);
		}
		return result;
	});
