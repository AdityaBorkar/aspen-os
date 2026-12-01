import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { employeeSeparation } from "#/db-schemas";
import { CreateSeparationSchema } from "#/types";

const InputSchema = z.object({
	input: CreateSeparationSchema,
});
export const createSeparation = Workflow.name("hr.transition.create-separation")
	.input(InputSchema)
	.handler(async ({ input }, ctx) => {
		const parsed = input;
		const [result] = await ctx.db
			.insert(employeeSeparation)
			.values({
				employee_id: parsed.employeeId,
				exit_date: parsed.exitDate,
				metadata: parsed.metadata ?? null,
				notes: parsed.notes ?? null,
				reason: parsed.reason ?? null,
				resignation_date: parsed.resignationDate ?? null,
			})
			.returning();
		return result;
	});
