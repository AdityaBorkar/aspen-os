import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { shiftType } from "#/db-schemas";
import { UpdateShiftTypeSchema } from "#/types";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
	patch: UpdateShiftTypeSchema,
});
export const updateShiftType = Workflow.name("hr.shift.type.update")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const parsed = patch;
		const [updated] = await ctx.db
			.update(shiftType)
			.set({ ...parsed, updated_at: new Date() })
			.where(eq(shiftType.id, id))
			.returning();
		return updated;
	});
