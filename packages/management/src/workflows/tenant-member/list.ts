import { Workflow } from "@aspen-os/platform/server";
import { members, users } from "@aspen-os/platform/server/db-schemas";
import { asc, eq } from "drizzle-orm";

import { TenantMemberListInputSchema } from "#/schemas/tenant-member";
import { requireTenantId } from "#/utils/require-tenant";
import { toTenantMemberDto } from "#/utils/tenant-member";

export const listTenantMembers = Workflow.name("tenant-member.list")
	.input(TenantMemberListInputSchema)
	.handler(async (input, ctx) =>
		ctx.step.run("query", async () => {
			const tenantId = await requireTenantId(ctx, input.slug);

			const rows = await ctx.db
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
				.where(eq(members.organizationId, tenantId))
				.orderBy(asc(users.name));

			return rows.map(toTenantMemberDto);
		}),
	);
