import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { fetchOrgBranchStep } from "#/workflow-steps/fetch-org-branch";

export const getOrgBranch = Workflow.name("masters.org_branch.get")
	.input(z.object({ id: z.string() }))
	.handler(async (input, ctx) => ctx.step.run(fetchOrgBranchStep, { id: input.id }));
