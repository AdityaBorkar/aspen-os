import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { IdSchema } from "#/types";
import { fetchTaskStep } from "#/workflow-steps/fetch-task";

export const getTask = Workflow.name("task.get")
	.input(z.object({ id: IdSchema }))
	.handler(async ({ id }, ctx) => ctx.step.run(fetchTaskStep, { id }));
