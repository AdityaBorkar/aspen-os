import { organizations } from "@aspen-os/platform/server/db-schemas";
import { eq } from "drizzle-orm";

import { managedOrganization } from "#/db-schemas";
import { CreateOrganizationSchema } from "#/types";
import { requireContractorUser } from "#/utils/require-contractor-user";
import { Workflow } from "#/utils/workflow";
import { fetchOrganization } from "#/workflows/organization/fetch";

export const createOrganization = Workflow.name("organization.create")
	.input(CreateOrganizationSchema)
	.auth({ action: "create", resource: "organization" })
	.handler(async (input, ctx) => {
		if (input.contractorId) {
			await requireContractorUser(ctx, input.contractorId);
		}
		const org = await ctx.step.run("create-organization", async () =>
			ctx.auth.service.api.createOrganization({
				body: {
					logo: input.logo ?? undefined,
					name: input.name,
					slug: input.slug,
					userId: input.userId,
				},
			}),
		);
		const organizationId = org.id;
		const provisioning = await ctx.step
			.run("provision-tenant", async () => {
				const result = await ctx.dbUnit.provisionTenant(organizationId);
				// Isolated S3 bucket per organization, mirroring the isolated database.
				await ctx.storage.provisionTenantBucket(organizationId);
				return result;
			})
			.catch(async (error) => {
				ctx.log.error(
					`Provisioning failed for organization "${organizationId}", cleaning up organization`,
					error instanceof Error ? error : new Error(String(error)),
					{ organizationId, phase: "provision-tenant" },
				);
				try {
					await ctx.dbUnit.controlPlaneDb
						.delete(organizations)
						.where(eq(organizations.id, organizationId));
				} catch (cleanupError) {
					ctx.log.error(
						`Failed to cleanup organization "${organizationId}"`,
						cleanupError instanceof Error ? cleanupError : new Error(String(cleanupError)),
						{ organizationId, phase: "cleanup-organization" },
					);
				}
				throw error;
			});
		await ctx.step.run("seed-profile", async () => {
			await ctx.dbUnit.seedTenantDb(provisioning, async (tenantDb) => {
				await tenantDb.insert(organizations).values({
					createdAt: new Date(),
					id: organizationId,
					logo: input.logo ?? null,
					name: input.name,
					slug: input.slug,
				});
			});
		});
		await ctx.step.run("record-organization", async () => {
			await ctx.dbUnit.db.insert(managedOrganization).values({
				contractor_id: input.contractorId ?? null,
				id: organizationId,
				plan: input.plan ?? null,
				signup_at: new Date(),
				status: "onboarding",
			});
		});
		await ctx.notify({
			action: "CREATED",
			entityId: organizationId,
			entityType: "ORGANIZATION",
			newData: {
				contractorId: input.contractorId ?? null,
				name: input.name,
				plan: input.plan ?? null,
				slug: input.slug,
				status: "onboarding",
			},
			prevData: null,
		});
		return ctx.runWorkflow(fetchOrganization, { id: organizationId });
	});
