import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { fetchFilterViewStep } from "#/workflow-steps/fetch-filter-view";
import { assertCanAccess } from "#/workflow-steps/filter-view-access";

const GetInputSchema = z.object({ id: z.string() });
export const getFilterView = Workflow.name("workspace.filter-view.get")
	.input(GetInputSchema)
	.handler(async ({ id }, ctx) => {
		const view = await ctx.step.run(fetchFilterViewStep, { id });
		assertCanAccess(view, ctx.actorId);
		return view;
	});
