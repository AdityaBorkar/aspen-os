import { describeSource } from "#/query/registry";
import { DescribeQuerySchema } from "#/schemas/query";

import { Workflow } from "@aspen-os/platform/server";

export const describeQuery = Workflow.name("masters.query.describe")
  .input(DescribeQuerySchema)
  .handler(async (input, ctx) => ctx.step.run("describe", () => describeSource(input.source)));
