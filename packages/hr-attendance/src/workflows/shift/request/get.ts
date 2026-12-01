import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { shiftRequest } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const getShiftRequest = Workflow.name("hr.shift.request.get")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [result] = await ctx.db
			.select()
			.from(shiftRequest)
			.where(eq(shiftRequest.id, id))
			.limit(1);
		if (!result) {
			throw new Error(`Shift request with id "${id}" not found.`);
		}
		return result;
	});
