import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { IdSchema } from "#/types";
import { fetchProjectStep } from "#/workflow-steps/fetch-project";

export const getProject = Workflow.name("project.get")
	.input(z.object({ id: IdSchema }))
	.handler(async ({ id }, ctx) => ctx.step.run(fetchProjectStep, { id }));
