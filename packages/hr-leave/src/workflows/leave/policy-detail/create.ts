import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { leavePolicyDetail } from "#/db-schemas";
import { CreateLeavePolicyDetailSchema } from "#/types";
import { fetchLeavePolicy, fetchLeaveType } from "#/workflows/utils";

const InputSchema = z.object({
	input: CreateLeavePolicyDetailSchema,
});
export const createLeavePolicyDetail = Workflow.name("hr.leave.policy-detail.create")
	.input(InputSchema)
	.handler(async ({ input }, ctx) => {
		const parsed = input;
		// Verify leave policy exists
		await fetchLeavePolicy(ctx.db, parsed.leavePolicyId);
		// Verify leave type exists
		await fetchLeaveType(ctx.db, parsed.leaveType);
		const [result] = await ctx.db
			.insert(leavePolicyDetail)
			.values({
				carry_forward_days: parsed.carryForwardDays ?? 0,
				leave_policy_id: parsed.leavePolicyId,
				leave_type: parsed.leaveType,
				max_days: parsed.maxDays,
			})
			.returning();
		return result;
	});
