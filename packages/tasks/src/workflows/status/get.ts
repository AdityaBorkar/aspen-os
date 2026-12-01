import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { IdSchema } from "#/types";
import { fetchStatusStep } from "#/workflow-steps/fetch-status";

export const getStatus = Workflow.name("status.get")
	.input(z.object({ id: IdSchema }))
	.handler(async ({ id }, ctx) => ctx.step.run(fetchStatusStep, { id }));
