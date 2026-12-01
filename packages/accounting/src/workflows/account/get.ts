import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { fetchAccountStep } from "#/workflow-steps/fetch-account";

const InputSchema = z.object({ id: z.string() });
export const getAccount = Workflow.name("accounting.account.get")
	.input(InputSchema)
	.handler(async ({ id }, ctx) => ctx.step.run(fetchAccountStep, { id }));
