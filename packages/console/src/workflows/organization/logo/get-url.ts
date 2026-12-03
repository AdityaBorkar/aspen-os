import { organizations } from "@aspen-os/platform/server/db-schemas";
import { eq } from "drizzle-orm";

import { LogoUrlSchema } from "#/schemas/logo";
import { getLogoSignedUrl } from "#/utils/logo-storage";
import { Workflow } from "#/utils/workflow";

/**
 * Resolve a signed display URL for an organization logo.
 *
 * Reads the Storage reference from `organization.logo` and mints a short-lived
 * GET URL. Returns `{ key: null, url: null }` when no logo is set.
 */
export const getOrganizationLogoUrl = Workflow.name("organization.logo.get-url")
	.input(LogoUrlSchema)
	.auth({ action: "read", resource: "organization" })
	.handler(async (input, ctx) =>
		ctx.step.run("resolve-url", async () => {
			const [row] = await ctx.dbUnit.db
				.select({ logo: organizations.logo })
				.from(organizations)
				.where(eq(organizations.id, input.id))
				.limit(1);
			if (!row) {
				throw new Error(`Organization with id "${input.id}" not found.`);
			}
			if (!row.logo) {
				return { key: null, url: null };
			}
			const url = await getLogoSignedUrl(ctx.storage, row.logo, input.expiresIn ?? 3600);
			return { key: row.logo, url };
		}),
	);
