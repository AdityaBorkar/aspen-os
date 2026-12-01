import { WorkflowStep } from "@aspen-os/platform/server";
import { z } from "zod";

import { workspaceDraft } from "#/db-schemas";
import { IdSchema } from "#/types";
import { fetchRowOrThrow } from "#/workflow-steps/fetch-row";

export const fetchDraftStep = WorkflowStep.name("workspace-fetch-draft")
	.input(z.object({ id: IdSchema }))
	.handler(async (input, ctx) =>
		fetchRowOrThrow(ctx.db, { id: input.id, label: "Draft", table: workspaceDraft }),
	);
