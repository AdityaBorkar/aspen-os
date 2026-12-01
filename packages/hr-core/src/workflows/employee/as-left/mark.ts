import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { employee } from "#/db-schemas";

const InputSchema = z.object({
	dateOfLeaving: z.string().min(1, "dateOfLeaving is required"),
	id: z.string().min(1, "id is required"),
});
export const markAsLeft = Workflow.name("hr.employee.mark-as-left")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id, dateOfLeaving } = input;
		const [updated] = await ctx.db
			.update(employee)
			.set({
				date_of_leaving: dateOfLeaving,
				status: "left",
				updated_at: new Date(),
			})
			.where(eq(employee.id, id))
			.returning();
		return updated;
	});
