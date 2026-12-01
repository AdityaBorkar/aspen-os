import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { IdSchema } from "#/schemas";
import { fetchAttributeStep } from "#/workflow-steps/fetch";

const GetInputSchema = z.object({ id: IdSchema });
export const getAttribute = Workflow.name("products.attribute.get")
	.input(GetInputSchema)
	.handler(async ({ id }, ctx) => ctx.step.run(fetchAttributeStep, { id }));
