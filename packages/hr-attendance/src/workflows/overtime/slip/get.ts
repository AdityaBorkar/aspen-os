import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { overtimeSlip } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const getOvertimeSlip = Workflow.name("hr.overtime.slip.get")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [result] = await ctx.db
			.select()
			.from(overtimeSlip)
			.where(eq(overtimeSlip.id, id))
			.limit(1);
		if (!result) {
			throw new Error(`Overtime slip with id "${id}" not found.`);
		}
		return result;
	});
