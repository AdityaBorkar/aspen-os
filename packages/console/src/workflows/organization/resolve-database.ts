import { z } from "zod";

import { SlugSchema } from "#/types";
import { Workflow } from "#/utils/workflow";
import { getOrganizationBySlug } from "#/workflows/organization/get-by-slug";

/**
 * Resolve an organization slug to its isolated tenant database name for
 * middleware routing. Needs no session.
 */
export const createResolveDatabase = Workflow.name("organization.resolve-database")
	.input(z.object({ slug: SlugSchema }))
	.auth({ action: "read", resource: "organization" })
	.handler(async (input, ctx) => {
		const organization = await ctx.runWorkflow(getOrganizationBySlug, input);
		if (!organization) {
			throw new Error(`Workspace with slug "${input.slug}" not found.`);
		}
		const databaseName = await ctx.dbUnit.resolveDatabaseName(organization.id);
		return { databaseName };
	});
