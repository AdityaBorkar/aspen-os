import { Workflow } from "@aspen-os/platform/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { dmsEntityLabel } from "#/db-schemas";
import { EntityTypeSchema } from "#/types";

const RemoveLabelSchema = z.object({
	entityId: z.string(),
	entityType: EntityTypeSchema,
	labelId: z.string(),
});
export const removeLabel = Workflow.name("dms.label.remove")
	.input(RemoveLabelSchema)
	.handler(async ({ entityId, entityType, labelId }, ctx) => {
		await ctx.db
			.delete(dmsEntityLabel)
			.where(
				and(
					eq(dmsEntityLabel.entity_id, entityId),
					eq(dmsEntityLabel.entity_type, entityType),
					eq(dmsEntityLabel.label_id, labelId),
				),
			);
		return { removed: true };
	});
