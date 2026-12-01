import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { automationRule } from "#/db-schemas/automation-rule";
import { IdSchema } from "#/types";

export const deleteAutomationRule = Workflow.name("automation.delete")
	.input(z.object({ id: IdSchema }))
	.handler(async ({ id }, ctx) => {
		await ctx.db.delete(automationRule).where(eq(automationRule.id, id));
	});
