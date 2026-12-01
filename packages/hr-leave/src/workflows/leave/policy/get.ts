import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { leavePolicy } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const getLeavePolicy = Workflow.name("hr.leave.policy.get")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [result] = await ctx.db.select().from(leavePolicy).where(eq(leavePolicy.id, id)).limit(1);
		if (!result) {
			throw new Error(`Leave policy with id "${id}" not found.`);
		}
		return result;
	});
