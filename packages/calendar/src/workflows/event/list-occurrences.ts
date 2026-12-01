import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { EventFiltersSchema, OccurrencesQuerySchema } from "#/types";
import { resolveActorId } from "#/workflow-steps/access-service";
import { queryEvents } from "#/workflow-steps/event-service";
import { expandOccurrences, resolveOccurrenceRange } from "#/workflow-steps/recurrence";

const InputSchema = z.object({
	filters: z.optional(EventFiltersSchema),
	query: z.optional(OccurrencesQuerySchema),
});
export const listEventOccurrences = Workflow.name("calendar.event.list-occurrences")
	.input(InputSchema)
	.handler(async ({ filters, query }, ctx) => {
		const parsedFilters = z.parse(EventFiltersSchema, filters ?? {});
		const parsedQuery = z.parse(OccurrencesQuerySchema, query ?? {});
		const events = await queryEvents(ctx.db, resolveActorId(ctx.actorId), parsedFilters);
		const range = resolveOccurrenceRange(parsedQuery);
		return events.flatMap((event) => expandOccurrences(event, range));
	});
