import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { AUDIT_ENTITY_TYPE } from "#/utils/constants";
import { isAuditRow, normalize } from "#/workflows/activity/shared";

export const getClassActivity = Workflow.name("dms.activity.class")
	.input(
		z.object({
			classId: z.string(),
			limit: z.optional(z.number().int()).default(100),
			offset: z.optional(z.number().int()).default(0),
		}),
	)
	.handler(async ({ classId, limit, offset }, ctx) => {
		const rows = await ctx.audit.query({
			entityId: classId,
			entityType: AUDIT_ENTITY_TYPE.CLASS,
			limit,
			offset,
		});
		return rows.filter(isAuditRow).map(normalize);
	});
