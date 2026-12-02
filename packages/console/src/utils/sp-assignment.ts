import type { SchemaMap, WorkflowContext } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";

import { serviceProvider } from "#/db-schemas";
import { ROLES } from "#/utils/constants";

export function validateRoleAssignment(
	role: string | null | undefined,
	spId: string | null | undefined,
): void {
	if (role === ROLES.SP_USER && !spId) {
		throw new Error("spId is required when role is 'sp_user'.");
	}
	if (role !== ROLES.SP_USER && spId) {
		throw new Error("spId must not be set when role is not 'sp_user'.");
	}
}

export async function upsertSpAssignment<TSchemas extends SchemaMap>(
	ctx: WorkflowContext<TSchemas>,
	userId: string,
	spId: string,
): Promise<void> {
	// One SP links at most one user: detach the user wherever it is linked,
	// then attach it to the target SP row.
	await ctx.db
		.update(serviceProvider)
		.set({ updated_at: new Date(), user_id: null })
		.where(eq(serviceProvider.user_id, userId));
	await ctx.db
		.update(serviceProvider)
		.set({ updated_at: new Date(), user_id: userId })
		.where(eq(serviceProvider.id, spId));
}

export async function clearSpAssignment<TSchemas extends SchemaMap>(
	ctx: WorkflowContext<TSchemas>,
	userId: string,
): Promise<void> {
	await ctx.db
		.update(serviceProvider)
		.set({ updated_at: new Date(), user_id: null })
		.where(eq(serviceProvider.user_id, userId));
}
