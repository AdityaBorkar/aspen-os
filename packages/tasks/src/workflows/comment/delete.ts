import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { comment } from "#/db-schemas/comment";
import { IdSchema } from "#/types";
import { fetchCommentStep } from "#/workflow-steps/fetch-comment";

export const deleteComment = Workflow.name("comment.delete")
	.input(z.object({ id: IdSchema }))
	.handler(async ({ id }, ctx) => {
		await ctx.step.run(fetchCommentStep, { id });
		const [updated] = await ctx.db
			.update(comment)
			.set({ body: "[comment deleted]", is_deleted: true })
			.where(eq(comment.id, id))
			.returning();
		return updated;
	});
