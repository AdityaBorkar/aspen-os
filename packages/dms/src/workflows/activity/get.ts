import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { isAuditRow, mapEntityType, normalize } from "#/workflows/activity/shared";

const ActivityInputSchema = z.object({
	entityId: z.string(),
	entityType: z.optional(z.string()).default("file"),
	limit: z.optional(z.number().int()).default(100),
	offset: z.optional(z.number().int()).default(0),
});
export const getActivity = Workflow.name("dms.activity.get")
	.input(ActivityInputSchema)
	.handler(async ({ entityId, entityType, limit, offset }, ctx) => {
		const rows = await ctx.audit.query({
			entityId,
			entityType: mapEntityType(entityType),
			limit,
			offset,
		});
		return rows.filter(isAuditRow).map(normalize);
	});
