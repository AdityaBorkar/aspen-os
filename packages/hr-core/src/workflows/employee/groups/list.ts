import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { employeeGroup } from "#/db-schemas";

const InputSchema = z.object({});
export const listGroups = Workflow.name("hr.employee.list-groups")
	.input(InputSchema)
	.handler(async (_input, ctx) => ctx.db.select().from(employeeGroup));
