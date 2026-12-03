import { organizations } from "@aspen-os/platform/server/db-schemas";
import { eq } from "drizzle-orm";

import { UploadLogoSchema } from "#/schemas/logo";
import {
	computeLogoKey,
	removeLogoObject,
	toLogoUploadBody,
	uploadLogoObject,
} from "#/utils/logo-storage";
import { Workflow } from "#/utils/workflow";
import { fetchOrganization } from "#/workflows/organization/fetch";

/**
 * Upload an organization logo through the Storage unit.
 *
 * Bytes are written to Storage under `logos/tenant/<id>/<fileName>` and the
 * returned logical key is stored on the better-auth `organization.logo`
 * column. The database holds only the Storage reference, never bytes or
 * external URLs.
 */
export const uploadOrganizationLogo = Workflow.name("organization.logo.upload")
	.input(UploadLogoSchema)
	.auth({ action: "update", resource: "organization" })
	.handler(async (input, ctx) => {
		const current = await ctx.runWorkflow(fetchOrganization, { id: input.id });
		const storageKey = computeLogoKey({
			fileName: input.fileName,
			ownerId: input.id,
			ownerType: "tenant",
		});
		const fileObject = await ctx.step.run("upload-storage", async () =>
			uploadLogoObject(ctx.storage, {
				body: toLogoUploadBody(input.body),
				contentType: input.contentType,
				key: storageKey,
				ownerId: input.id,
			}),
		);
		const previous = current.logo;
		await ctx.step.run("store-reference", async () => {
			const [updated] = await ctx.dbUnit.db
				.update(organizations)
				.set({ logo: storageKey })
				.where(eq(organizations.id, input.id))
				.returning();
			if (!updated) {
				throw new Error(`Organization with id "${input.id}" not found.`);
			}
		});
		if (previous && previous !== storageKey) {
			await ctx.step.run("remove-previous", async () => {
				await removeLogoObject(ctx.storage, previous).catch(() => undefined);
			});
		}
		await ctx.notify({
			action: "UPDATED",
			diffData: { logo: storageKey },
			entityId: input.id,
			entityType: "ORGANIZATION",
			newData: { logo: storageKey, size: fileObject.size },
			prevData: null,
		});
		return ctx.runWorkflow(fetchOrganization, { id: input.id }, { stepName: "fetch-updated" });
	});
