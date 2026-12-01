import { JsonValueSchema } from "@aspen-os/platform/server";
import { z } from "zod";

import { AutomationTriggerSchema } from "#/schemas/enums";
import { IdSchema, NameSchema } from "#/schemas/utils";

export const CreateAutomationRuleSchema = z.object({
	actions: JsonValueSchema,
	conditions: z.optional(z.nullable(JsonValueSchema)),
	isActive: z.optional(z.boolean()),
	name: NameSchema,
	projectId: IdSchema,
	trigger: AutomationTriggerSchema,
});
export type CreateAutomationRuleInput = z.infer<typeof CreateAutomationRuleSchema>;
export const UpdateAutomationRuleSchema = CreateAutomationRuleSchema.omit({
	projectId: true,
}).partial();
export type UpdateAutomationRuleInput = z.infer<typeof UpdateAutomationRuleSchema>;
