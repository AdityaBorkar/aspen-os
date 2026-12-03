import { members, users } from "@aspen-os/platform/server/db-schemas";
import { and, eq } from "drizzle-orm";

import { OrganizationMemberKeySchema } from "#/schemas/tenant-member";
import { toTenantMemberDto } from "#/utils/tenant-member";
import { Workflow } from "#/utils/workflow";

export const getOrganizationMember = Workflow.name("user.member.get")
	.input(OrganizationMemberKeySchema)
	.auth({ action: "read", resource: "organization" })
	.handler(async (input, ctx) =>
		ctx.step.run("query", async () => {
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
				.where(
					and(eq(members.organizationId, input.organizationId), eq(members.userId, input.userId)),
				)
				.limit(1);
			if (!row) {
				throw new Error("User not found in this workspace");
			}
			return toTenantMemberDto(row);
		}),
	);
