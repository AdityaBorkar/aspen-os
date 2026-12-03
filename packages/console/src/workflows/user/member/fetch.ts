import { members, users } from "@aspen-os/platform/server/db-schemas";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { IdSchema } from "#/types";
import { toTenantMemberDto } from "#/utils/tenant-member";
import { Workflow } from "#/utils/workflow";

export const fetchOrganizationMember = Workflow.name("user.member.fetch")
	.input(z.object({ id: IdSchema }))
	.auth({ action: "read", resource: "organization" })
	.handler(async (input, ctx) => {
		const [row] = await ctx.dbUnit.db
			.select({
				createdAt: members.createdAt,
				email: users.email,
				id: members.id,
				name: users.name,
				role: members.role,
				userId: members.userId,
			})
			.from(members)
			.innerJoin(users, eq(members.userId, users.id))
			.where(eq(members.id, input.id))
			.limit(1);
		if (!row) {
			throw new Error(`Workspace member with id "${input.id}" not found.`);
		}
		return toTenantMemberDto(row);
	});
