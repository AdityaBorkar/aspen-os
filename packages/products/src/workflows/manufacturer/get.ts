import { Workflow } from "@aspen-os/platform/server";
import { object } from "valibot";

import { IdSchema } from "#/schemas";
import { fetchManufacturerStep } from "#/workflow-steps/fetch";

const GetInputSchema = object({ id: IdSchema });

export const getManufacturer = Workflow.name("products.manufacturer.get")
	.input(GetInputSchema)
	.handler(async ({ id }, ctx) => ctx.step.run(fetchManufacturerStep, { id }));
