import { organizations } from "@aspen-os/platform/server/db-schemas";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { managedOrganization } from "#/db-schemas";
import { IdSchema, UpdateOrganizationSchema } from "#/types";
import { requireContractorUser } from "#/utils/require-contractor-user";
import { stripUndefined } from "#/utils/strip-undefined";
import { Workflow } from "#/utils/workflow";
import { fetchOrganization } from "#/workflows/organization/fetch";

export const updateOrganization = Workflow.name("organization.update")
	.input(
		z.object({
			id: IdSchema,
			patch: UpdateOrganizationSchema,
		}),
	)
	.auth({ action: "update", resource: "organization" })
	.handler(async (input, ctx) => {
		const { id, patch } = input;
		const current = await ctx.runWorkflow(fetchOrganization, { id });
		const data = stripUndefined(patch);
		if (Object.keys(data).length === 0) {
			return current;
		}
		if (data.contractorId !== undefined && data.contractorId !== null) {
			const { contractorId } = data;
			await ctx.step.run("validate-contractor", async () => {
				await requireContractorUser(ctx, contractorId);
			});
		}
		// `name`/`slug`/`logo` are owned by the better-auth organization row;
		// everything else lives on the companion.
		const { branding, logo, name, plan, contractorId, slug, status, suspendedReason } = data;
		const organizationData = stripUndefined({ logo, name, slug });
		const companionData = stripUndefined({
			branding,
			contractor_id: contractorId,
			plan,
			status,
		});
		const suspension: { suspended_at?: Date | null; suspended_reason?: string | null } = {};
		if (status === "suspended") {
			suspension.suspended_at = new Date();
			suspension.suspended_reason = suspendedReason ?? current.suspendedReason ?? null;
		} else if (status !== undefined) {
			suspension.suspended_at = null;
			suspension.suspended_reason = null;
		} else if (suspendedReason !== undefined) {
			suspension.suspended_reason = suspendedReason;
		}
		await ctx.step.run("update-record", async () => {
			if (Object.keys(organizationData).length > 0) {
				await ctx.dbUnit.db
					.update(organizations)
					.set(organizationData)
					.where(eq(organizations.id, id));
			}
			const [companion] = await ctx.dbUnit.db
				.update(managedOrganization)
				.set({ ...companionData, ...suspension, updated_at: new Date() })
				.where(eq(managedOrganization.id, id))
				.returning();
			if (!companion) {
				throw new Error(`Organization with id "${id}" not found.`);
			}
		});
		const updated = await ctx.runWorkflow(fetchOrganization, { id }, { stepName: "fetch-updated" });
		await ctx.notify({
			action: "UPDATED",
			entityId: id,
			entityType: "ORGANIZATION",
			newData: updated,
			prevData: current,
		});
		return updated;
	});
