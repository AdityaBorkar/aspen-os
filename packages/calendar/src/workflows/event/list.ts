import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { EventFiltersSchema } from "#/types";
import { resolveActorId } from "#/workflow-steps/access-service";
import { queryEvents } from "#/workflow-steps/event-service";

const ListInputSchema = z.object({ filters: z.optional(EventFiltersSchema) });
export const listEvents = Workflow.name("calendar.event.list")
	.input(ListInputSchema)
	.handler(async ({ filters }, ctx) => {
		const parsed = z.parse(EventFiltersSchema, filters ?? {});
		return queryEvents(ctx.db, resolveActorId(ctx.actorId), parsed);
	});
