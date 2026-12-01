import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { IdSchema } from "#/schemas";
import { fetchItemPriceStep } from "#/workflow-steps/fetch";

const GetInputSchema = z.object({ id: IdSchema });
export const getItemPrice = Workflow.name("products.item-price.get")
	.input(GetInputSchema)
	.handler(async ({ id }, ctx) => ctx.step.run(fetchItemPriceStep, { id }));
