import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { hrSettings } from "#/db-schemas";

const InputSchema = z.object({});
export const getHrSettings = Workflow.name("hr.config.hr.get")
	.input(InputSchema)
	.handler(async (_input, ctx) => {
		const [settings] = await ctx.db.select().from(hrSettings).limit(1);
		return settings ?? null;
	});
