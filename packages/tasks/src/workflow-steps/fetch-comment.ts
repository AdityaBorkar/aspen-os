import { WorkflowStep } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { comment } from "#/db-schemas/comment";
import { IdSchema } from "#/types";
import { requireRow } from "#/workflows/utils";

export const fetchCommentStep = WorkflowStep.name("fetch-comment")
	.input(z.object({ id: IdSchema }))
	.handler(async (input, ctx) => {
		const rows = await ctx.db.select().from(comment).where(eq(comment.id, input.id)).limit(1);
		return requireRow(rows, "Comment", input.id);
	});
