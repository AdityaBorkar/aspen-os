import { Workflow } from "@aspen-os/platform/server";
import { organizations } from "@aspen-os/platform/server/db-schemas";
import { and, asc, eq, ilike, or } from "drizzle-orm";
import type { SQL } from "drizzle-orm";
import { object, optional } from "valibot";

import { managedOrganization } from "#/db-schemas";
import { TenantFiltersSchema } from "#/types";
import { escapeLikeTerm } from "#/utils/escape-like";

export const listTenants = Workflow.name("tenant.list")
	.input(
		object({
			filters: optional(TenantFiltersSchema),
		}),
	)
	.handler(async (input, ctx) =>
		ctx.step.run("query", async () => {
			const parsed = input.filters ?? {};
			const conditions: SQL[] = [];

			if (parsed.status) {
				conditions.push(eq(managedOrganization.status, parsed.status));
			}
			if (parsed.plan) {
				conditions.push(eq(managedOrganization.plan, parsed.plan));
			}
			if (parsed.serviceProviderId) {
				conditions.push(eq(managedOrganization.service_provider_id, parsed.serviceProviderId));
			}
			if (parsed.search) {
				const term = `%${escapeLikeTerm(parsed.search)}%`;
				const searchCondition = or(
					ilike(organizations.name, term),
					ilike(organizations.slug, term),
				);
				if (searchCondition) {
					conditions.push(searchCondition);
				}
			}

			const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

			return ctx.db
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
				.where(whereClause)
				.orderBy(asc(organizations.name))
				.limit(parsed.limit ?? 50)
				.offset(parsed.offset ?? 0);
		}),
	);
