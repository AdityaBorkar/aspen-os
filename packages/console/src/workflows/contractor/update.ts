import { z } from "zod";

import { IdSchema, NameSchema } from "#/types";
import { Workflow } from "#/utils/workflow";
import { updateUser } from "#/workflows/user/update";

export const updateContractor = Workflow.name("contractor.update")
	.input(
		z.object({
			id: IdSchema,
			name: NameSchema,
		}),
	)
	.auth({ action: "update", resource: "contractor" })
	.handler(async (input, ctx) => {
		const user = await ctx.runWorkflow(
			updateUser,
			{ id: input.id, patch: { name: input.name } },
			{ stepName: "update-user" },
		);
		await ctx.notify({
			action: "UPDATED",
			diffData: { name: input.name },
			entityId: user.id,
			entityType: "CONTRACTOR",
			newData: user,
			prevData: null,
		});
		return user;
	});
