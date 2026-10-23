import { Workflow } from "@aspen-os/platform/server";
import { array, object } from "valibot";

import { IdSchema } from "#/types";
import { topologicalSort } from "#/workflow-steps/dependency-graph";

export const topologicalSortTasks = Workflow.name("link.topological-sort")
	.input(object({ taskIds: array(IdSchema) }))
	.handler(async ({ taskIds }, ctx): Promise<string[]> =>
		ctx.step.run("query", async () => topologicalSort(ctx.db, taskIds)),
	);
