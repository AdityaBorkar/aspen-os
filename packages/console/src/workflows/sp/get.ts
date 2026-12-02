import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { IdSchema } from "#/types";
import { fetchServiceProviderStep } from "#/workflow-steps/fetch-sp";

export const getSp = Workflow.name("sp.get")
	.input(z.object({ id: IdSchema }))
	.handler(async (input, ctx) => ctx.step.run(fetchServiceProviderStep, { id: input.id }));
