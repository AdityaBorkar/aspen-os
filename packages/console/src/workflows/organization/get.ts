import { z } from "zod";

import { IdSchema } from "#/types";
import { Workflow } from "#/utils/workflow";
import { fetchOrganization } from "#/workflows/organization/fetch";

export const getOrganization = Workflow.name("organization.get")
	.input(z.object({ id: IdSchema }))
	.auth({ action: "read", resource: "organization" })
	.handler(async (input, ctx) => ctx.runWorkflow(fetchOrganization, input));
