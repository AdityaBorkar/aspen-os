import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { assertCanAccess } from "#/workflow-steps/access-service";
import { fetchDashboardStep } from "#/workflow-steps/fetch-dashboard";

const GetInputSchema = z.object({ id: z.string() });
export const getDashboard = Workflow.name("workspace.dashboard.get")
	.input(GetInputSchema)
	.handler(async ({ id }, ctx) => {
		const dashboard = await ctx.step.run(fetchDashboardStep, { id });
		assertCanAccess(dashboard, ctx.actorId);
		return dashboard;
	});
