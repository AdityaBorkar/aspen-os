import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { accountingJournalTemplate } from "#/db-schemas/settings";

const InputSchema = z.object({ id: z.string() });
export const getJournalTemplate = Workflow.name("accounting.journal-template.get")
	.input(InputSchema)
	.handler(async ({ id }, ctx) => {
		const [row] = await ctx.db
			.select()
			.from(accountingJournalTemplate)
			.where(eq(accountingJournalTemplate.id, id))
			.limit(1);
		if (!row) {
			throw new Error(`Journal template "${id}" not found.`);
		}
		return row;
	});
