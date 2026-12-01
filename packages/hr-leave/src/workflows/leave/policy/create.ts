import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { leavePolicy } from "#/db-schemas";
import { CreateLeavePolicySchema } from "#/types";

const InputSchema = z.object({
	input: CreateLeavePolicySchema,
});
export const createLeavePolicy = Workflow.name("hr.leave.policy.create")
	.input(InputSchema)
	.handler(async ({ input }, ctx) => {
		const parsed = input;
		const [result] = await ctx.db
			.insert(leavePolicy)
			.values({
				description: parsed.description ?? null,
				name: parsed.name,
			})
			.returning();
		return result;
	});
