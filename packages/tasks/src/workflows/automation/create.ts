import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { automationRule } from "#/db-schemas/automation-rule";
import { CreateAutomationRuleSchema } from "#/types";

const CreateInputSchema = z.object({
	input: CreateAutomationRuleSchema,
});
export const createAutomationRule = Workflow.name("automation.create")
	.input(CreateInputSchema)
	.handler(async ({ input }, ctx) => {
		const [result] = await ctx.db
			.insert(automationRule)
			.values({
				actions: input.actions,
				conditions: input.conditions ?? null,
				is_active: input.isActive ?? true,
				name: input.name,
				project_id: input.projectId,
				trigger: input.trigger,
			})
			.returning();
		return result;
	});
