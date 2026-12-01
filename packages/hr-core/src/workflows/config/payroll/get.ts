import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { payrollSettings } from "#/db-schemas";

const InputSchema = z.object({});
export const getPayrollSettings = Workflow.name("hr.config.payroll.get")
	.input(InputSchema)
	.handler(async (_input, ctx) => {
		const [settings] = await ctx.db.select().from(payrollSettings).limit(1);
		return settings ?? null;
	});
