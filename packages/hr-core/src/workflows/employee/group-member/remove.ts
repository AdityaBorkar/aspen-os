import { Workflow } from "@aspen-os/platform/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { employeeGroupMember } from "#/db-schemas";

const InputSchema = z.object({
	employeeId: z.string().min(1, "employeeId is required"),
	groupId: z.string().min(1, "groupId is required"),
});
export const removeGroupMember = Workflow.name("hr.employee.remove-group-member")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { groupId, employeeId } = input;
		const [deleted] = await ctx.db
			.delete(employeeGroupMember)
			.where(
				and(
					eq(employeeGroupMember.group_id, groupId),
					eq(employeeGroupMember.employee_id, employeeId),
				),
			)
			.returning();
		return deleted;
	});
