import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { restoreFile } from "#/workflows/file/restore";
import { restoreFolder } from "#/workflows/folder/restore";

const RestoreSchema = z.object({
	entityType: z.enum(["file", "folder"]),
	expiryDate: z.optional(z.string()),
	id: z.string(),
});
export const restoreFromTrash = Workflow.name("dms.trash.restore")
	.input(RestoreSchema)
	.handler(async ({ id, entityType, expiryDate }, ctx) => {
		const runOptions = {
			actorId: ctx.actorId,
			audit: ctx.audit,
			config: ctx.config,
			db: ctx.db,
			pubsub: ctx.pubsub,
		};
		if (entityType === "folder") {
			return restoreFolder.run({ id }, runOptions);
		}
		return restoreFile.run({ expiryDate, id }, runOptions);
	});
