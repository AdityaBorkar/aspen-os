import { z } from "zod";

import { IdSchema } from "#/types";
import { Workflow } from "#/utils/workflow";
import { deleteUser } from "#/workflows/user/delete";
import { fetchUser } from "#/workflows/user/fetch";

export const deleteContractor = Workflow.name("contractor.delete")
	.input(z.object({ id: IdSchema }))
	.auth({ action: "delete", resource: "contractor" })
	.handler(async (input, ctx) => {
		const current = await ctx.runWorkflow(fetchUser, { id: input.id });
		const removed = await ctx.runWorkflow(
			deleteUser,
			{ id: input.id },
			{ stepName: "delete-user" },
		);
		await ctx.notify({
			action: "DELETED",
			entityId: input.id,
			entityType: "CONTRACTOR",
			newData: null,
			prevData: current,
		});
		return removed;
	});
