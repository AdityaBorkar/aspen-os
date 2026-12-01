import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { employeeGroupMember } from "#/db-schemas";

const InputSchema = z.object({
	groupId: z.string().min(1, "groupId is required"),
});
export const listGroupMembers = Workflow.name("hr.employee.list-group-members")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { groupId } = input;
		return ctx.db
			.select()
			.from(employeeGroupMember)
			.where(eq(employeeGroupMember.group_id, groupId));
	});
