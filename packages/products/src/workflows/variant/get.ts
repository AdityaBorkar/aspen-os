import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { IdSchema } from "#/schemas";
import { fetchItemStep } from "#/workflow-steps/fetch";

const GetInputSchema = z.object({ id: IdSchema });
export const getVariant = Workflow.name("products.variant.get")
	.input(GetInputSchema)
	.handler(async ({ id }, ctx) => {
		const row = await ctx.step.run(fetchItemStep, { id });
		if (!row.template_item_id) {
			throw new Error(`Item with id "${id}" is not a variant.`);
		}
		return row;
	});
