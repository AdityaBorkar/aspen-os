import { WorkflowStep } from "@aspen-os/platform/server";
import { z } from "zod";

import { workspaceDeliverySchedule } from "#/db-schemas";
import { IdSchema } from "#/types";
import { fetchRowOrThrow } from "#/workflow-steps/fetch-row";

export const fetchScheduleStep = WorkflowStep.name("workspace-fetch-schedule")
	.input(z.object({ id: IdSchema }))
	.handler(async (input, ctx) =>
		fetchRowOrThrow(ctx.db, { id: input.id, label: "Schedule", table: workspaceDeliverySchedule }),
	);
