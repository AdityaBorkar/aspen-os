import { Workflow } from "@aspen-os/platform/server";
import { members, users } from "@aspen-os/platform/server/db-schemas";
import { and, eq } from "drizzle-orm";

import { TenantMemberGetInputSchema } from "#/schemas/tenant-member";
import { requireTenantId } from "#/utils/require-tenant";
import { toTenantMemberDto } from "#/utils/tenant-member";

export const getTenantMember = Workflow.name("tenant-member.get")
	.input(TenantMemberGetInputSchema)
	.handler(async (input, ctx) =>
		ctx.step.run("query", async () => {
			const tenantId = await requireTenantId(ctx, input.slug);

			const [row] = await ctx.db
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
				.where(and(eq(members.organizationId, tenantId), eq(members.id, input.id)))
				.limit(1);

			if (!row) {
				throw new Error("User not found in this workspace");
			}

			return toTenantMemberDto(row);
		}),
	);
