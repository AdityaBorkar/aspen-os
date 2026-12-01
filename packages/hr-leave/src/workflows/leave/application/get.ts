import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { leaveApplication } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const getLeaveApplication = Workflow.name("hr.leave.application.get")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [result] = await ctx.db
			.select()
			.from(leaveApplication)
			.where(eq(leaveApplication.id, id))
			.limit(1);
		if (!result) {
			throw new Error(`Leave application with id "${id}" not found.`);
		}
		return result;
	});
