import { organizations } from "@aspen-os/platform/server/db-schemas";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { managedOrganization } from "#/db-schemas";
import { SlugSchema } from "#/types";
import { Workflow } from "#/utils/workflow";
import { organizationProjection } from "#/workflows/organization/projection";

/**
 * Full organization read by slug with a left-joined companion, returning
 * `null` when no organization uses the slug. Companion fields arrive as null
 * for organizations created outside provisioning.
 */
export const getOrganizationBySlug = Workflow.name("organization.get-by-slug")
	.input(z.object({ slug: SlugSchema }))
	.auth({ action: "read", resource: "organization" })
	.handler(async ({ slug }, ctx) => {
		const [row] = await ctx.dbUnit.db
			.select(organizationProjection)
			.from(organizations)
			.leftJoin(managedOrganization, eq(managedOrganization.id, organizations.id))
			.where(eq(organizations.slug, slug))
			.limit(1);
		return row ?? null;
	});
