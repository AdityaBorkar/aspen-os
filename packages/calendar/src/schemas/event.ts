import { z } from "zod";

import {
	CalendarAudienceTypeSchema,
	EventStatusSchema,
	RecurrenceFrequencySchema,
	WeekdaySchema,
} from "#/schemas/enums";
import { IdSchema, ScopeTypeSchema } from "#/schemas/utils";

export const EventRecurrenceSchema = z
	.object({
		byDay: z.optional(z.array(WeekdaySchema).min(1, "byDay must list at least one weekday")),
		count: z.optional(z.number().int().min(1, "count must be at least 1")),
		frequency: RecurrenceFrequencySchema,
		interval: z.optional(z.number().int().min(1, "interval must be at least 1")).default(1),
		until: z.optional(z.string()),
	})
	.refine(
		(value) => !(value.count !== undefined && value.until !== undefined),
		"count and until are mutually exclusive",
	)
	.refine(
		(value) => value.byDay === undefined || value.frequency === "weekly",
		"byDay is only valid for weekly recurrence",
	);
export type EventRecurrence = z.infer<typeof EventRecurrenceSchema>;
export const CreateEventSchema = z.object({
	allDay: z.optional(z.boolean()).default(false),
	audienceId: z.optional(z.nullable(z.string())),
	audienceType: z.optional(CalendarAudienceTypeSchema).default("organization"),
	color: z.optional(z.nullable(z.string())),
	description: z.optional(z.nullable(z.string())),
	endsAt: z.optional(z.nullable(z.date())),
	location: z.optional(z.nullable(z.string())),
	recurrence: z.optional(z.nullable(EventRecurrenceSchema)),
	sourceEntityId: z.optional(z.nullable(IdSchema)),
	sourceType: z.optional(z.nullable(ScopeTypeSchema)),
	startsAt: z.date(),
	status: z.optional(EventStatusSchema).default("confirmed"),
	timezone: z.optional(z.nullable(z.string())),
	title: z.string().min(1, "title is required"),
});
export type CreateEventInput = z.infer<typeof CreateEventSchema>;
export const UpdateEventSchema = z.object({
	allDay: z.optional(z.boolean()),
	audienceId: z.optional(z.nullable(z.string())),
	audienceType: z.optional(CalendarAudienceTypeSchema),
	color: z.optional(z.nullable(z.string())),
	description: z.optional(z.nullable(z.string())),
	endsAt: z.optional(z.nullable(z.date())),
	location: z.optional(z.nullable(z.string())),
	recurrence: z.optional(z.nullable(EventRecurrenceSchema)),
	sourceEntityId: z.optional(z.nullable(IdSchema)),
	sourceType: z.optional(z.nullable(ScopeTypeSchema)),
	startsAt: z.optional(z.date()),
	status: z.optional(EventStatusSchema),
	timezone: z.optional(z.nullable(z.string())),
	title: z.optional(z.string().min(1, "title is required")),
});
export type UpdateEventInput = z.infer<typeof UpdateEventSchema>;
export const EventFiltersSchema = z.object({
	audienceId: z.optional(z.string()),
	audienceType: z.optional(CalendarAudienceTypeSchema),
	from: z.optional(z.date()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	search: z.optional(z.string()),
	sourceEntityId: z.optional(z.string()),
	sourceType: z.optional(z.string()),
	status: z.optional(EventStatusSchema),
	to: z.optional(z.date()),
});
export type EventFilters = z.infer<typeof EventFiltersSchema>;
export const OccurrencesQuerySchema = z.object({
	from: z.optional(z.date()),
	limit: z.optional(z.number().int()),
	to: z.optional(z.date()),
});
export type OccurrencesQuery = z.infer<typeof OccurrencesQuerySchema>;
