import { Workflow } from "@aspen-os/platform/server";
import { eq, sql } from "drizzle-orm";
import { z } from "zod";

import { dmsSetting } from "#/db-schemas";
import { FILE_EVENTS } from "#/pubsub";
import { getDmsConfig } from "#/runtime";
import { resolveDownloadExpiry } from "#/services/download-link-service";
import { getSignedGetUrl } from "#/services/storage-bridge";
import { DownloadOptionsSchema, FileIdSchema } from "#/types";
import { AUDIT_ACTION, AUDIT_ENTITY_TYPE, SETTING_KEYS } from "#/utils/constants";
import { fetchFileStep } from "#/workflow-steps/fetch-file";
import { getSetting } from "#/workflow-steps/settings-service";

const DownloadInputSchema = z.object({
	id: FileIdSchema,
	options: z.optional(DownloadOptionsSchema),
});
export const downloadFile = Workflow.name("dms.file.download")
	.input(DownloadInputSchema)
	.handler(async ({ id, options }, ctx) => {
		const file = await ctx.step.run(fetchFileStep, { id });
		const config = getDmsConfig();
		// One named prepared statement, bound twice and run as a single batch:
		// the server parses the shape once per connection and reuses the plan.
		const settingByKey = ctx.db
			.select({ value: dmsSetting.value })
			.from(dmsSetting)
			.where(eq(dmsSetting.key, sql.placeholder("key")))
			.prepare("dms_setting_by_key");
		const [defaultRows, maxRows] = await ctx.db.batch([
			settingByKey.bind({ key: SETTING_KEYS.PRESIGNED_URL_DEFAULT_EXPIRY }),
			settingByKey.bind({ key: SETTING_KEYS.PRESIGNED_URL_MAX_EXPIRY }),
		]);
		const defaultExpirySetting = defaultRows[0]?.value ?? null;
		const maxExpirySetting = maxRows[0]?.value ?? null;
		const defaultExpiryParsed = z.safeParse(z.number(), defaultExpirySetting);
		const maxExpiryParsed = z.safeParse(z.number(), maxExpirySetting);
		const defaultExpiry = defaultExpiryParsed.success
			? defaultExpiryParsed.data
			: config.defaultDownloadLinkExpiry;
		const maxExpiry = maxExpiryParsed.success ? maxExpiryParsed.data : config.maxDownloadLinkExpiry;
		const expiresIn = resolveDownloadExpiry({
			defaultExpiry,
			maxExpiry,
			requested: options?.expiresIn,
		});
		const url = await ctx.step.run("get-signed-url", async () =>
			getSignedGetUrl({ expiresIn, key: file.storage_key }),
		);
		const logDownloads = await getSetting(ctx.db, SETTING_KEYS.LOG_DOWNLOADS);
		if (logDownloads) {
			await ctx.audit.write({
				action: AUDIT_ACTION.DOWNLOADED,
				entityId: file.id,
				entityType: AUDIT_ENTITY_TYPE.FILE,
				metadata: { storage_key: file.storage_key, version: file.version },
			});
		}
		await ctx.pubsub.publish(FILE_EVENTS.DOWNLOADED, {
			file: { id: file.id, name: file.name, owner_id: file.owner_id },
			userId: ctx.actorId ?? "",
		});
		return { expiresIn, file, url };
	});
