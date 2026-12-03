import { members } from "@aspen-os/platform/server/db-schemas";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { managedOrganization } from "#/db-schemas";
import { IdSchema } from "#/types";
import { Workflow } from "#/utils/workflow";
import { fetchUser } from "#/workflows/user/fetch";

export const deleteUser = Workflow.name("user.delete")
	.input(z.object({ id: IdSchema }))
	.auth({ action: "delete", resource: "user" })
	.handler(async (input, ctx) => {
		const { id } = input;
		const previous = await ctx.runWorkflow(fetchUser, { id });
		await ctx.step.run("leave-workspaces", async () => {
			await ctx.dbUnit.db.delete(members).where(eq(members.userId, id));
		});
		await ctx.step.run("unassign-tenants", async () => {
			await ctx.dbUnit.db
				.update(managedOrganization)
				.set({ contractor_id: null, updated_at: new Date() })
				.where(eq(managedOrganization.contractor_id, id));
		});
		await ctx.step.run("delete-auth-user", async () => {
			await ctx.auth.rest.user.remove({ id });
		});
		await ctx.notify({
			action: "DELETED",
			entityId: id,
			entityType: "PLATFORM_USER",
			newData: null,
			prevData: previous,
		});
		return { id };
	});
