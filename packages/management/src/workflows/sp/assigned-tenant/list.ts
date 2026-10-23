import { Workflow } from "@aspen-os/platform/server";
import { organizations } from "@aspen-os/platform/server/db-schemas";
import { asc, eq } from "drizzle-orm";
import { object } from "valibot";

import { managedOrganization } from "#/db-schemas";
import { IdSchema, LimitSchema, OffsetSchema } from "#/types";
import { requireServiceProvider } from "#/utils/require-sp";

export const listAssignedTenants = Workflow.name("sp.assigned-tenants")
	.input(
		object({
			limit: LimitSchema,
			offset: OffsetSchema,
			spId: IdSchema,
		}),
	)
	.handler(async (input, ctx) => {
		const { spId } = input;

		await requireServiceProvider(ctx, spId);

		return ctx.step.run("query", async () =>
			ctx.db
				.select({
					createdAt: organizations.createdAt,
					id: organizations.id,
					logo: organizations.logo,
					name: organizations.name,
					plan: managedOrganization.plan,
					serviceProviderId: managedOrganization.service_provider_id,
					signupAt: managedOrganization.signup_at,
					slug: organizations.slug,
					status: managedOrganization.status,
				})
				.from(managedOrganization)
				.innerJoin(organizations, eq(organizations.id, managedOrganization.id))
				.where(eq(managedOrganization.service_provider_id, spId))
				.orderBy(asc(managedOrganization.id))
				.limit(input.limit ?? 50)
				.offset(input.offset ?? 0),
		);
	});
