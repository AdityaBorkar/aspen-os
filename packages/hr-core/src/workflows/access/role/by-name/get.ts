import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { hrRole } from "#/db-schemas";

const InputSchema = z.object({
	name: z.string().min(1, "name is required"),
});
export const getRoleByName = Workflow.name("hr.access.get-role-by-name")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { name } = input;
		const [record] = await ctx.db.select().from(hrRole).where(eq(hrRole.name, name)).limit(1);
		return record ?? null;
	});
