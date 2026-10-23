import { Workflow } from "@aspen-os/platform/server";
import { organizations } from "@aspen-os/platform/server/db-schemas";
import { asc } from "drizzle-orm";
import { object } from "valibot";

import { LimitSchema, OffsetSchema } from "#/types";

/**
 * Public branding list for the logged-out organization picker. Needs no
 * session. Returns `{ id, logo, name, slug }` ordered by name; branding-only
 * on purpose, use `tenant.list` for tenant state (plan, status).
 */
export const listTenantBranding = Workflow.name("tenant.list-branding")
	.input(object({ limit: LimitSchema, offset: OffsetSchema }))
	.handler(async (input, ctx) =>
		ctx.step.run("query", async () =>
			ctx.db
				.select({
					id: organizations.id,
					logo: organizations.logo,
					name: organizations.name,
					slug: organizations.slug,
				})
				.from(organizations)
				.orderBy(asc(organizations.name))
				.limit(input.limit ?? 50)
				.offset(input.offset ?? 0),
		),
	);
