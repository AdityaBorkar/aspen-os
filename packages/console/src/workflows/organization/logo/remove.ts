import { organizations } from "@aspen-os/platform/server/db-schemas";
import { eq } from "drizzle-orm";

import { RemoveLogoSchema } from "#/schemas/logo";
import { removeLogoObject } from "#/utils/logo-storage";
import { Workflow } from "#/utils/workflow";
import { fetchOrganization } from "#/workflows/organization/fetch";

/**
 * Remove an organization logo.
 *
 * Deletes the Storage object behind `organization.logo` and clears the column
 * to `null`. Missing logos are a no-op returning the current organization.
 */
export const removeOrganizationLogo = Workflow.name("organization.logo.remove")
	.input(RemoveLogoSchema)
	.auth({ action: "update", resource: "organization" })
	.handler(async (input, ctx) => {
		const current = await ctx.runWorkflow(fetchOrganization, { id: input.id });
		const storageKey = current.logo;
		if (!storageKey) {
			return current;
		}
		await ctx.step.run("remove-storage", async () => {
			await removeLogoObject(ctx.storage, storageKey).catch(() => undefined);
		});
		await ctx.step.run("clear-reference", async () => {
			const [updated] = await ctx.dbUnit.db
				.update(organizations)
				.set({ logo: null })
				.where(eq(organizations.id, input.id))
				.returning();
			if (!updated) {
				throw new Error(`Organization with id "${input.id}" not found.`);
			}
		});
		await ctx.notify({
			action: "UPDATED",
			diffData: { logo: null },
			entityId: input.id,
			entityType: "ORGANIZATION",
			newData: null,
			prevData: { logo: storageKey },
		});
		return ctx.runWorkflow(fetchOrganization, { id: input.id }, { stepName: "fetch-updated" });
	});
