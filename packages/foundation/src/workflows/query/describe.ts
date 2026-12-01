import { Workflow } from "@aspen-os/platform/server";

import { describeSource } from "#/query/registry";
import { DescribeQuerySchema } from "#/schemas/query";

export const describeQuery = Workflow.name("masters.query.describe")
	.input(DescribeQuerySchema)
	.handler(async (input, ctx) => ctx.step.run("describe", () => describeSource(input.source)));
