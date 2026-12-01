import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { leavePeriod } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const getLeavePeriod = Workflow.name("hr.leave.period.get")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [result] = await ctx.db.select().from(leavePeriod).where(eq(leavePeriod.id, id)).limit(1);
		if (!result) {
			throw new Error(`Leave period with id "${id}" not found.`);
		}
		return result;
	});
