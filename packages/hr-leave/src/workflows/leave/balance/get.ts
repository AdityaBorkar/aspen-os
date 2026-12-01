import { Workflow } from "@aspen-os/platform/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { leaveAllocation } from "#/db-schemas";
import { allocationDays } from "#/workflows/leave-accounts";
import type { AllocationDays } from "#/workflows/leave-accounts";

const InputSchema = z.object({
	employeeId: z.string().min(1, "employeeId is required"),
	leavePeriod: z.string().min(1, "leavePeriod is required"),
});
export const getLeaveBalance = Workflow.name("hr.leave.balance.get")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { employeeId, leavePeriod } = input;
		const allocations = await ctx.db
			.select()
			.from(leaveAllocation)
			.where(
				and(
					eq(leaveAllocation.employee_id, employeeId),
					eq(leaveAllocation.leave_period, leavePeriod),
				),
			);
		const balances: (AllocationDays & {
			leaveType: string;
		})[] = [];
		for (const alloc of allocations) {
			balances.push({ ...allocationDays(alloc), leaveType: alloc.leave_type });
		}
		return balances;
	});
