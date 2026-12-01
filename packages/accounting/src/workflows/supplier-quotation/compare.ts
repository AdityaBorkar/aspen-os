import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { accountingSupplierQuotation } from "#/db-schemas/purchase";
import { parseMoney } from "#/utils/money";

const InputSchema = z.object({ rfqId: z.string() });
export const compareSupplierQuotations = Workflow.name("accounting.supplier-quotation.compare")
	.input(InputSchema)
	.handler(async ({ rfqId }, ctx) =>
		ctx.step.run("query", async () => {
			const quotations = await ctx.db
				.select()
				.from(accountingSupplierQuotation)
				.where(eq(accountingSupplierQuotation.rfq_id, rfqId));
			const rows: {
				grandTotal: number;
				quotationId: string;
				supplierId: string;
			}[] = [];
			for (const quotation of quotations) {
				rows.push({
					grandTotal: parseMoney(quotation.grand_total),
					quotationId: quotation.id,
					supplierId: quotation.supplier_id,
				});
			}
			return rows.toSorted((first, second) => first.grandTotal - second.grandTotal);
		}),
	);
