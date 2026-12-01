import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { IdSchema } from "#/schemas";
import { fetchPriceListStep } from "#/workflow-steps/fetch";

const GetInputSchema = z.object({ id: IdSchema });
export const getPriceList = Workflow.name("products.price-list.get")
	.input(GetInputSchema)
	.handler(async ({ id }, ctx) => ctx.step.run(fetchPriceListStep, { id }));
