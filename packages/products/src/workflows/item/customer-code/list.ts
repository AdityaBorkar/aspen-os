import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { productsItemCustomerCode } from "#/db-schemas";
import { IdSchema } from "#/schemas";

const ListInputSchema = z.object({ itemId: IdSchema });
export const listCustomerCodes = Workflow.name("products.item.customer-code.list")
	.input(ListInputSchema)
	.handler(async (input, ctx) =>
		ctx.step.run("query", async () =>
			ctx.db
				.select()
				.from(productsItemCustomerCode)
				.where(eq(productsItemCustomerCode.item_id, input.itemId)),
		),
	);
