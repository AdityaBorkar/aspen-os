import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { IdSchema } from "#/types";
import { fetchOrganizationStep } from "#/workflow-steps/fetch-organization";

export const getOrganization = Workflow.name("organization.get")
	.input(z.object({ id: IdSchema }))
	.handler(async (input, ctx) => ctx.step.run(fetchOrganizationStep, { id: input.id }));
