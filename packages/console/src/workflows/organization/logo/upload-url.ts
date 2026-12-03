import { organizations } from "@aspen-os/platform/server/db-schemas";
import { eq } from "drizzle-orm";

import { Workflow } from "#/definitions/workflow";
import { computeFileKey, getFileUploadUrl, removeFileObject } from "#/lib/file-storage";
import {
	AttachLogoSchema,
	IssueLogoUploadUrlSchema,
	LOGO_ALLOWED_CONTENT_TYPES,
	LOGO_KEY_PREFIX,
} from "#/schemas/logo";
import { getOrganization } from "#/workflows/organization/get";

/**
 * Issue a direct-to-Storage upload URL for an organization logo.
 *
 * The client PUTs bytes to `uploadUrl`, then calls
 * `organization.logo.attach` with the returned `key`. The database stores
 * only the Storage key.
 */
export const issueOrganizationLogoUploadUrl = Workflow.name("organization.logo.issue-upload-url")
	.input(IssueLogoUploadUrlSchema)
	.auth({ action: "update", resource: "organization" })
	.handler(async (input, ctx) => {
		await ctx.runWorkflow(getOrganization, { id: input.id });
		const key = computeFileKey({
			fileName: input.fileName,
			ownerId: input.id,
			ownerType: "organization",
			prefix: LOGO_KEY_PREFIX,
		});
		const uploadUrl = await ctx.step.run("issue-url", async () =>
			getFileUploadUrl(ctx.storage, key, input.contentType, {
				allowedContentTypes: LOGO_ALLOWED_CONTENT_TYPES,
				expiresIn: input.expiresIn ?? 1800,
				label: "logos",
			}),
		);
		return { key, uploadUrl };
	});

/**
 * Attach an already-uploaded Storage key as the organization logo.
 *
 * Pair with `organization.logo.issue-upload-url`: upload bytes directly to
 * Storage, then persist the key reference on `organization.logo`.
 */
export const attachOrganizationLogo = Workflow.name("organization.logo.attach")
	.input(AttachLogoSchema)
	.auth({ action: "update", resource: "organization" })
	.handler(async (input, ctx) => {
		const current = await ctx.runWorkflow(getOrganization, { id: input.id });
		const previous = current.logo;
		await ctx.step.run("store-reference", async () => {
			const [updated] = await ctx.dbUnit.db
				.update(organizations)
				.set({ logo: input.storageKey })
				.where(eq(organizations.id, input.id))
				.returning();
			if (!updated) {
				throw new Error(`Organization with id "${input.id}" not found.`);
			}
		});
		if (previous && previous !== input.storageKey) {
			await ctx.step.run("remove-previous", async () => {
				await removeFileObject(ctx.storage, previous).catch(() => undefined);
			});
		}
		await ctx.notify({
			action: "UPDATED",
			diffData: { logo: input.storageKey },
			entityId: input.id,
			entityType: "ORGANIZATION",
			newData: { logo: input.storageKey },
			prevData: null,
		});
		return ctx.runWorkflow(getOrganization, { id: input.id }, { stepName: "fetch-updated" });
	});
