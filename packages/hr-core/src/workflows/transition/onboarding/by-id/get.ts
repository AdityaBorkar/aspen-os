import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { employeeOnboarding } from "#/db-schemas";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const getOnboardingById = Workflow.name("hr.transition.get-onboarding-by-id")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		const [result] = await ctx.db
			.select()
			.from(employeeOnboarding)
			.where(eq(employeeOnboarding.id, id))
			.limit(1);
		if (!result) {
			throw new Error(`Onboarding with id "${id}" not found.`);
		}
		return result;
	});
