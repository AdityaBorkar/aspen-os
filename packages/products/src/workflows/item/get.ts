import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { IdSchema } from "#/schemas";
import { fetchItemStep } from "#/workflow-steps/fetch";

const GetInputSchema = z.object({ id: IdSchema });
export const getItem = Workflow.name("products.item.get")
	.input(GetInputSchema)
	.handler(async ({ id }, ctx) => ctx.step.run(fetchItemStep, { id }));
