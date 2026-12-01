import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { hrPermission } from "#/db-schemas";

const InputSchema = z.object({
	module: z.string().min(1, "module is required"),
});
export const listPermissionsByModule = Workflow.name("hr.access.list-permissions-by-module")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { module } = input;
		return ctx.db.select().from(hrPermission).where(eq(hrPermission.module, module));
	});
