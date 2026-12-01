import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { accountingQuotation, accountingQuotationItem } from "#/db-schemas/sales";

const InputSchema = z.object({ id: z.string() });
export const getQuotation = Workflow.name("accounting.quotation.get")
	.input(InputSchema)
	.handler(async ({ id }, ctx) => {
		const [quotation] = await ctx.db
			.select()
			.from(accountingQuotation)
			.where(eq(accountingQuotation.id, id))
			.limit(1);
		if (!quotation) {
			throw new Error(`Quotation "${id}" not found.`);
		}
		const items = await ctx.db
			.select()
			.from(accountingQuotationItem)
			.where(eq(accountingQuotationItem.quotation_id, id));
		return { items, quotation };
	});
