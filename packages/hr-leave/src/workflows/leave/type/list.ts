import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { leaveType } from "#/db-schemas";

const InputSchema = z.object({});
export const listLeaveTypes = Workflow.name("hr.leave.type.list")
	.input(InputSchema)
	.handler(async (_input, ctx) => ctx.db.select().from(leaveType));
