import type { SchemaMap, WorkflowContext } from "@aspen-os/platform/server";
import { organizations } from "@aspen-os/platform/server/db-schemas";
import { eq } from "drizzle-orm";

export async function requireTenantId<TSchemas extends SchemaMap>(
	ctx: WorkflowContext<TSchemas>,
	slug: string,
): Promise<string> {
	const [row] = await ctx.db
		.select({ id: organizations.id })
		.from(organizations)
		.where(eq(organizations.slug, slug))
		.limit(1);

	if (!row) {
		throw new Error("Workspace not found");
	}

	return row.id;
}
