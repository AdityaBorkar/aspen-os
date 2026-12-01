import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { statusTransition } from "#/db-schemas/status-transition";
import { IdSchema } from "#/types";

export const listTransitions = Workflow.name("status.list-transitions")
	.input(z.object({ projectId: IdSchema }))
	.handler(async ({ projectId }, ctx) =>
		ctx.step.run("query", async () =>
			ctx.db.select().from(statusTransition).where(eq(statusTransition.project_id, projectId)),
		),
	);
