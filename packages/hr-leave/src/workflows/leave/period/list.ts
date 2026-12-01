import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { leavePeriod } from "#/db-schemas";

const InputSchema = z.object({});
export const listLeavePeriods = Workflow.name("hr.leave.period.list")
	.input(InputSchema)
	.handler(async (_input, ctx) => ctx.db.select().from(leavePeriod));
