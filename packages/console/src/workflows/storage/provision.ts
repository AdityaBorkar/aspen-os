import { ProvisionStorageBucketSchema } from "#/schemas/storage";
import { Workflow } from "#/utils/workflow";
import { fetchOrganization } from "#/workflows/organization/fetch";

/**
 * Ensure an organization's isolated S3 bucket exists. Idempotent: safe to retry
 * for organizations onboarded before per-tenant buckets existed.
 */
export const provisionStorageBucket = Workflow.name("storage.provision")
	.input(ProvisionStorageBucketSchema)
	.auth({ action: "create", resource: "storage" })
	.handler(async (input, ctx) => {
		await ctx.runWorkflow(fetchOrganization, { id: input.tenantId });
		const bucket = await ctx.step.run("ensure-bucket", async () =>
			ctx.storage.provisionTenantBucket(input.tenantId),
		);
		return { bucket, tenantId: input.tenantId };
	});
