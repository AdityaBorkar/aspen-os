import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { shiftRequest } from "#/db-schemas";
import { UpdateShiftRequestSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateShiftRequestSchema,
});
export const updateShiftRequest = Workflow.name("hr.shift.request.update")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(shiftRequest)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(shiftRequest.id, id))
			.returning();
		return updated;
	});
