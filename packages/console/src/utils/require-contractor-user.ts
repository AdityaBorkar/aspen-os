import type { SchemaMap, WorkflowContext } from "@aspen-os/platform/server";
import { users } from "@aspen-os/platform/server/db-schemas";
import { eq } from "drizzle-orm";

/**
 * Require the contractor user to exist — there is no separate contractor
 * table. Use this wherever a contractor user id is accepted (tenant
 * assignment, onboarding, contractor-scoped listings).
 */
export async function requireContractorUser<TSchemas extends SchemaMap>(
	ctx: WorkflowContext<TSchemas>,
	userId: string,
): Promise<void> {
	const [user] = await ctx.dbUnit.db
		.select({ id: users.id })
		.from(users)
		.where(eq(users.id, userId))
		.limit(1);
	if (!user) {
		throw new Error(`Contractor user with id "${userId}" not found.`);
	}
}
