import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { shiftLocation } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deleteShiftLocation = Workflow.name("hr.shift.location.delete")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [updated] = await ctx.db
			.update(shiftLocation)
			.set({ is_active: false, updated_at: new Date() })
			.where(eq(shiftLocation.id, id))
			.returning();
		return updated;
	});
