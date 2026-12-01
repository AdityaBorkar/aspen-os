import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { BranchIdSchema } from "#/schemas/admin";
import { fetchBranchStep, toBranchDto } from "#/workflow-steps/fetch-admin";
import { findBranchIdBySubdomain } from "#/workflows/shared/branch-lifecycle";

const GetBranchSchema = z.object({
	id: z.optional(z.string()),
	subdomain: z.optional(z.string()),
});
const GetBranchInputSchema = z.object({ input: GetBranchSchema });
export const getBranch = Workflow.name("healthcare.admin.get-branch")
	.input(GetBranchInputSchema)
	.handler(async ({ input }, ctx) => {
		const parsed = z.parse(GetBranchSchema, input);
		if (parsed.id) {
			const row = await ctx.step.run(fetchBranchStep, {
				id: z.parse(BranchIdSchema, { id: parsed.id }).id,
			});
			return toBranchDto(row);
		}
		if (parsed.subdomain) {
			const id = await ctx.step.run("resolve-subdomain", async () =>
				findBranchIdBySubdomain(ctx.db, parsed.subdomain ?? ""),
			);
			if (!id) {
				throw new Error(`Branch with subdomain "${parsed.subdomain}" not found.`);
			}
			const row = await ctx.step.run(fetchBranchStep, { id });
			return toBranchDto(row);
		}
		throw new Error("Branch lookup needs an id or a subdomain.");
	});
