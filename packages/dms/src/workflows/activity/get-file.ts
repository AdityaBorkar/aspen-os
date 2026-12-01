import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { AUDIT_ENTITY_TYPE } from "#/utils/constants";
import { isAuditRow, normalize } from "#/workflows/activity/shared";

export const getFileActivity = Workflow.name("dms.activity.file")
	.input(
		z.object({
			fileId: z.string(),
			limit: z.optional(z.number().int()).default(100),
			offset: z.optional(z.number().int()).default(0),
		}),
	)
	.handler(async ({ fileId, limit, offset }, ctx) => {
		const rows = await ctx.audit.query({
			entityId: fileId,
			entityType: AUDIT_ENTITY_TYPE.FILE,
			limit,
			offset,
		});
		return rows.filter(isAuditRow).map(normalize);
	});
