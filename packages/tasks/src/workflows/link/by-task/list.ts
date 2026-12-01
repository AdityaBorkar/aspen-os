import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { taskLink } from "#/db-schemas/task-link";
import { IdSchema } from "#/types";

export const listLinksByTask = Workflow.name("link.list-by-task")
	.input(z.object({ taskId: IdSchema }))
	.handler(async ({ taskId }, ctx) =>
		ctx.step.run("query", async () => {
			const [outgoing, incoming] = await ctx.db.batch([
				ctx.db.select().from(taskLink).where(eq(taskLink.source_id, taskId)),
				ctx.db.select().from(taskLink).where(eq(taskLink.target_id, taskId)),
			]);
			return { incoming, outgoing };
		}),
	);
