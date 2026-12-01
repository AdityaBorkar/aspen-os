import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { quickSearch } from "#/services/search-service";
import { QuickSearchSchema } from "#/types";

export const quickSearchWorkflow = Workflow.name("dms.search.quick")
	.input(z.object({ input: QuickSearchSchema, userId: z.string() }))
	.handler(async ({ input, userId }, ctx) => {
		const parsed = z.parse(QuickSearchSchema, input);
		return quickSearch(ctx.db, {
			admin: userId === "dms:admin",
			limit: parsed.limit,
			query: parsed.query,
			userId,
		});
	});
