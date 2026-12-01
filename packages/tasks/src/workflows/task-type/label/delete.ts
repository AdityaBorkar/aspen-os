import { masterEntityLabel, masterLabel } from "@aspen-os/foundation";
import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { object } from "valibot";

import { IdSchema } from "#/types";

export const deleteLabel = Workflow.name("task-type.delete-label")
	.input(object({ id: IdSchema }))
	.handler(async ({ id }, ctx) => {
		await ctx.db.delete(masterEntityLabel).where(eq(masterEntityLabel.label_id, id));
		await ctx.db.delete(masterLabel).where(eq(masterLabel.id, id));
	});
