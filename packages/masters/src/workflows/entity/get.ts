import { Workflow } from "@aspen-os/platform/server";

import { WithIdSchema } from "#/types";
import { fetchEntityStep } from "#/workflow-steps/fetch-entity";

export const getEntity = Workflow.name("masters.entity.get")
	.input(WithIdSchema)
	.handler(async (input, ctx) => ctx.step.run(fetchEntityStep, { id: input.id }));
