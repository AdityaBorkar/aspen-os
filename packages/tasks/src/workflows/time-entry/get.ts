import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { IdSchema } from "#/types";
import { fetchTimeEntryStep } from "#/workflow-steps/fetch-time-entry";

export const getTimeEntry = Workflow.name("time-entry.get")
	.input(z.object({ id: IdSchema }))
	.handler(async ({ id }, ctx) => ctx.step.run(fetchTimeEntryStep, { id }));
