import { z } from "zod";

import { IdSchema } from "#/types";
import { Workflow } from "#/utils/workflow";
import { fetchUser } from "#/workflows/user/fetch";

export const getUser = Workflow.name("user.get")
	.input(z.object({ id: IdSchema }))
	.auth({ action: "read", resource: "user" })
	.handler(async (input, ctx) => ctx.runWorkflow(fetchUser, input));
