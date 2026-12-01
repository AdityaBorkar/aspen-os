import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { assertCanAccess } from "#/workflow-steps/access-service";
import { fetchDraftStep } from "#/workflow-steps/fetch-draft";

const GetInputSchema = z.object({ id: z.string() });
export const getDraft = Workflow.name("workspace.draft.get")
	.input(GetInputSchema)
	.handler(async ({ id }, ctx) => {
		const draft = await ctx.step.run(fetchDraftStep, { id });
		assertCanAccess(draft, ctx.actorId);
		return draft;
	});
