import { Workflow } from "@aspen-os/platform/server";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";

import { task } from "#/db-schemas/task";
import { IdSchema } from "#/types";

export const getSubTasks = Workflow.name("task.sub-tasks")
	.input(z.object({ parentId: IdSchema }))
	.handler(async ({ parentId }, ctx) =>
		ctx.step.run("query", async () =>
			ctx.db.select().from(task).where(eq(task.parent_id, parentId)).orderBy(desc(task.created_at)),
		),
	);
