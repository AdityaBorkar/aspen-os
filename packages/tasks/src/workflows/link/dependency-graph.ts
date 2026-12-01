import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { IdSchema } from "#/types";
import type { TaskDependencyNode } from "#/types";
import { buildDependencyGraph } from "#/workflow-steps/dependency-graph";

export const getTaskLinkDependencyGraph = Workflow.name("link.dependency-graph")
	.input(z.object({ taskIds: z.array(IdSchema) }))
	.handler(async ({ taskIds }, ctx): Promise<TaskDependencyNode[]> =>
		ctx.step.run("query", async () => buildDependencyGraph(ctx.db, taskIds)),
	);
