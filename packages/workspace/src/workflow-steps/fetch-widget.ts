import { WorkflowStep } from "@aspen-os/platform/server";
import { z } from "zod";

import { workspaceWidget } from "#/db-schemas";
import { IdSchema } from "#/types";
import { fetchRowOrThrow } from "#/workflow-steps/fetch-row";

export const fetchWidgetStep = WorkflowStep.name("workspace-fetch-widget")
	.input(z.object({ id: IdSchema }))
	.handler(async (input, ctx) =>
		fetchRowOrThrow(ctx.db, { id: input.id, label: "Widget", table: workspaceWidget }),
	);
