import { Workflow } from "@aspen-os/platform/server";
import { organizations } from "@aspen-os/platform/server/db-schemas";
import { and, asc, eq, ilike, or } from "drizzle-orm";
import type { SQL } from "drizzle-orm";
import { object, optional } from "valibot";

import { managedOrganization } from "#/db-schemas";
import { OrganizationFiltersSchema } from "#/types";
import { escapeLikeTerm } from "#/utils/escape-like";
import { tenantProjection } from "#/workflow-steps/tenant-projection";

export const listOrganizations = Workflow.name("organization.list")
	.input(
		object({
			filters: optional(OrganizationFiltersSchema),
		}),
	)
	.handler(async (input, ctx) =>
		ctx.step.run("query", async () => {
			const parsed = input.filters ?? {};
			const conditions: SQL[] = [];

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
				.select(tenantProjection)
				.from(managedOrganization)
				.innerJoin(organizations, eq(organizations.id, managedOrganization.id))
				.where(whereClause)
				.orderBy(asc(organizations.name))
				.limit(parsed.limit ?? 50)
				.offset(parsed.offset ?? 0);
		}),
	);
