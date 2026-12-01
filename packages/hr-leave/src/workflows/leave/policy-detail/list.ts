import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { leavePolicyDetail } from "#/db-schemas";

const InputSchema = z.object({
	leavePolicyId: z.string().min(1, "leavePolicyId is required"),
});
export const listLeavePolicyDetails = Workflow.name("hr.leave.policy-detail.list")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { leavePolicyId } = input;
		return ctx.db
			.select()
			.from(leavePolicyDetail)
			.where(eq(leavePolicyDetail.leave_policy_id, leavePolicyId));
	});
