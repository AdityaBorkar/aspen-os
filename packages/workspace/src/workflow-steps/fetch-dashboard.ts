import { WorkflowStep } from "@aspen-os/platform/server";
import { z } from "zod";

import { workspaceDashboard } from "#/db-schemas";
import { IdSchema } from "#/types";
import { fetchRowOrThrow } from "#/workflow-steps/fetch-row";

export const fetchDashboardStep = WorkflowStep.name("workspace-fetch-dashboard")
	.input(z.object({ id: IdSchema }))
	.handler(async (input, ctx) =>
		fetchRowOrThrow(ctx.db, { id: input.id, label: "Dashboard", table: workspaceDashboard }),
	);
