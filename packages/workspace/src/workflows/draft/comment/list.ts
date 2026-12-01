import { Workflow } from "@aspen-os/platform/server";
import { asc, eq } from "drizzle-orm";
import { z } from "zod";

import { workspaceDraftComment } from "#/db-schemas";
import { ListDraftCommentsSchema } from "#/types";
import { assertCanAccess } from "#/workflow-steps/access-service";
import { fetchDraftStep } from "#/workflow-steps/fetch-draft";

const ListInputSchema = z.object({ input: ListDraftCommentsSchema });
export const listDraftComments = Workflow.name("workspace.draft.comment.list")
	.input(ListInputSchema)
	.handler(async ({ input }, ctx) => {
		const parsed = z.parse(ListDraftCommentsSchema, input);
		const draft = await ctx.step.run(fetchDraftStep, { id: parsed.draftId });
		assertCanAccess(draft, ctx.actorId);
		return ctx.db
			.select()
			.from(workspaceDraftComment)
			.where(eq(workspaceDraftComment.draft_id, parsed.draftId))
			.orderBy(asc(workspaceDraftComment.created_at))
			.limit(parsed.limit ?? 50)
			.offset(parsed.offset ?? 0);
	});
