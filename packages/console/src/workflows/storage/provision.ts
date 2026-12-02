import { Workflow } from "@aspen-os/platform/server";

import { getConsoleStorage } from "#/runtime";
import { ProvisionStorageBucketSchema } from "#/schemas/storage";
import { fetchTenantStep } from "#/workflow-steps/fetch-tenant";

/**
 * Ensure a tenant's isolated S3 bucket exists. Idempotent: safe to retry
 * for tenants onboarded before per-tenant buckets existed.
 */
export const provisionStorageBucket = Workflow.name("storage.provision")
	.input(ProvisionStorageBucketSchema)
	.handler(async (input, ctx) => {
		await ctx.step.run(fetchTenantStep, { id: input.tenantId });
		const bucket = await ctx.step.run("ensure-bucket", async () =>
			getConsoleStorage().provisionTenantBucket(input.tenantId),
		);
		return { bucket, tenantId: input.tenantId };
	});
