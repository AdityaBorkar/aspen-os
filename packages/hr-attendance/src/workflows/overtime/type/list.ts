import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { overtimeType } from "#/db-schemas";

const InputSchema = z.object({});
export const listOvertimeTypes = Workflow.name("hr.overtime.type.list")
	.input(InputSchema)
	.handler(async (_input, ctx) => ctx.db.select().from(overtimeType));
