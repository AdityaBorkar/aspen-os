import { Workflow } from "@aspen-os/platform/server";
import { object, string } from "valibot";

import { fetchOrgBranchStep } from "#/workflow-steps/fetch-org-branch";

export const getOrgBranch = Workflow.name("masters.org_branch.get")
	.input(object({ id: string() }))
	.handler(async (input, ctx) => ctx.step.run(fetchOrgBranchStep, { id: input.id }));
