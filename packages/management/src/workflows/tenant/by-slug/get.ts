import { Workflow } from "@aspen-os/platform/server";
import { organizations } from "@aspen-os/platform/server/db-schemas";
import { eq } from "drizzle-orm";
import { object } from "valibot";

import { SlugSchema } from "#/types";

/**
 * Public branding lookup for logged-out surfaces (login page, tenant guard).
 * Needs no session: `slug` is unique, so this is an exact match returning
 * `null` when no organization uses the slug. `metadata` is returned as
 * stored (JSON text or null); callers parse it.
 */
export const getTenantBySlug = Workflow.name("tenant.get-by-slug")
	.input(object({ slug: SlugSchema }))
	.handler(async ({ slug }, ctx) =>
		ctx.step.run("query", async () => {
			const [row] = await ctx.db
				.select({
					createdAt: organizations.createdAt,
					id: organizations.id,
					logo: organizations.logo,
					metadata: organizations.metadata,
					name: organizations.name,
					slug: organizations.slug,
				})
				.from(organizations)
				.where(eq(organizations.slug, slug))
				.limit(1);

			return row ?? null;
		}),
	);
