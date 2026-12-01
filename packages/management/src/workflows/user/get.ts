import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { IdSchema } from "#/types";
import { fetchUserStep } from "#/workflow-steps/fetch-user";

export const getUser = Workflow.name("user.get")
	.input(z.object({ id: IdSchema }))
	.handler(async (input, ctx) => ctx.step.run(fetchUserStep, input));
