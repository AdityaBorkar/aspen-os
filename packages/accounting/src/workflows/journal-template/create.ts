import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { accountingJournalTemplate } from "#/db-schemas/settings";
import { AUDIT_ACTION, AUDIT_ENTITY_TYPE } from "#/utils/constants";

const TemplateLineSchema = z.object({
	accountId: z.string().min(1, "accountId is required"),
	credit: z.optional(z.number()).default(0),
	debit: z.optional(z.number()).default(0),
});
const CreateInputSchema = z.object({
	entryType: z.optional(z.nullable(z.string())).default("journal"),
	lines: z.array(TemplateLineSchema).min(2, "At least two lines are required"),
	name: z.string().min(1, "name is required"),
	narration: z.optional(z.nullable(z.string())),
});
export const createJournalTemplate = Workflow.name("accounting.journal-template.create")
	.input(CreateInputSchema)
	.handler(async (input, ctx) => {
		const parsed = z.parse(CreateInputSchema, input);
		const [row] = await ctx.db
			.insert(accountingJournalTemplate)
			.values({
				entry_type: parsed.entryType ?? "journal",
				lines: parsed.lines.map((line) => ({
					accountId: line.accountId,
					credit: line.credit ?? 0,
					debit: line.debit ?? 0,
				})),
				name: parsed.name,
				narration: parsed.narration ?? null,
			})
			.returning();
		if (!row) {
			throw new Error("Failed to create journal template.");
		}
		await ctx.step.run("audit", async () => {
			await ctx.audit.write({
				action: AUDIT_ACTION.CREATED,
				crudAction: "create",
				entityId: row.id,
				entityType: AUDIT_ENTITY_TYPE.JOURNAL_TEMPLATE,
				newState: { name: row.name },
			});
		});
		return row;
	});
