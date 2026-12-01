import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { leavePolicy } from "#/db-schemas";

const InputSchema = z.object({});
export const listLeavePolicies = Workflow.name("hr.leave.policy.list")
	.input(InputSchema)
	.handler(async (_input, ctx) => ctx.db.select().from(leavePolicy));
