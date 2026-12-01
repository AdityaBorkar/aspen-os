import { Workflow } from "@aspen-os/platform/server";
import { desc } from "drizzle-orm";
import { z } from "zod";

import { task } from "#/db-schemas/task";
import { TaskFiltersSchema } from "#/types";
import { buildTaskWhereClause } from "#/utils/filter-engine";

export const listTasks = Workflow.name("task.list")
	.input(z.object({ filters: z.optional(TaskFiltersSchema) }))
	.handler(async ({ filters }, ctx) =>
		ctx.step.run("query", async () => {
			const whereClause = buildTaskWhereClause(filters);
			return ctx.db.select().from(task).where(whereClause).orderBy(desc(task.created_at));
		}),
	);
