import { object } from "valibot";

import { IdSchema } from "#/server/comms/types";
import { fetchTemplateStep } from "#/server/comms/workflow-steps/fetch-template";
import { Workflow } from "#/server/workflows";

const GetInputSchema = object({ input: object({ id: IdSchema }) });

export const getTemplate = Workflow.name("comms.template.get")
	.input(GetInputSchema)
	.handler(async ({ input }, ctx) => ctx.step.run(fetchTemplateStep, { id: input.id }));
