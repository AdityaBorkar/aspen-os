import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { shiftLocation } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const getShiftLocation = Workflow.name("hr.shift.location.get")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [result] = await ctx.db
			.select()
			.from(shiftLocation)
			.where(eq(shiftLocation.id, id))
			.limit(1);
		if (!result) {
			throw new Error(`Shift location with id "${id}" not found.`);
		}
		return result;
	});
