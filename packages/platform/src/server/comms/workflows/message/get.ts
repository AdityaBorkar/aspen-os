import { object } from "valibot";

import { IdSchema } from "#/server/comms/types";
import { fetchMessageStep } from "#/server/comms/workflow-steps/fetch-message";
import { Workflow } from "#/server/workflows";

const GetInputSchema = object({ input: object({ id: IdSchema }) });

export const getMessage = Workflow.name("comms.message.get")
	.input(GetInputSchema)
	.handler(async ({ input }, ctx) => ctx.step.run(fetchMessageStep, { id: input.id }));
