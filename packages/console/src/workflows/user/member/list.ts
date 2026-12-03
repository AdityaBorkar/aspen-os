import { members, users } from "@aspen-os/platform/server/db-schemas";
import { asc, eq } from "drizzle-orm";

import { Workflow } from "#/definitions/workflow";
import { toOrganizationMemberDto } from "#/lib/organization-member";
import { OrganizationMemberFiltersSchema } from "#/schemas/organization-member";

export const listOrganizationMembers = Workflow.name("user.member.list")
	.input(OrganizationMemberFiltersSchema)
	.auth({ action: "read", resource: "organization" })
	.handler(async (input, ctx) =>
		ctx.step.run("query", async () => {
			const rows = await ctx.dbUnit.db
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
				.where(eq(members.organizationId, input.organizationId))
				.orderBy(asc(users.name))
				.limit(input.limit ?? 50)
				.offset(input.offset ?? 0);
			return rows.map(toOrganizationMemberDto);
		}),
	);
