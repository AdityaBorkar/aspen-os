import { Workflow } from "@aspen-os/platform/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { automationRule } from "#/db-schemas/automation-rule";
import { AutomationTriggerSchema } from "#/schemas/enums";
import { IdSchema } from "#/types";

export const getActiveAutomationRules = Workflow.name("automation.get-active")
	.input(z.object({ projectId: IdSchema, trigger: z.string() }))
	.handler(async ({ projectId, trigger }, ctx) => {
		const parsedTrigger = z.safeParse(AutomationTriggerSchema, trigger);
		if (!parsedTrigger.success) {
			return [];
		}
		return ctx.step.run("query", async () =>
			ctx.db
				.select()
				.from(automationRule)
				.where(
					and(
						eq(automationRule.project_id, projectId),
						eq(automationRule.trigger, parsedTrigger.data),
						eq(automationRule.is_active, true),
					),
				),
		);
	});
