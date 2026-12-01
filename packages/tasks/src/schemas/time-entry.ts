import { z } from "zod";

import { IdSchema, IntSchema } from "#/schemas/utils";

export const CreateTimeEntrySchema = z.object({
	billable: z.optional(z.boolean()),
	date: z.optional(z.date()),
	description: z.optional(z.nullable(z.string())),
	duration: IntSchema,
	taskId: IdSchema,
	userId: IdSchema,
});
export type CreateTimeEntryInput = z.infer<typeof CreateTimeEntrySchema>;
export const UpdateTimeEntrySchema = CreateTimeEntrySchema.omit({
	taskId: true,
	userId: true,
}).partial();
export type UpdateTimeEntryInput = z.infer<typeof UpdateTimeEntrySchema>;
export const TimeEntryFiltersSchema = z.object({
	billable: z.optional(z.boolean()),
	taskId: z.optional(IdSchema),
	userId: z.optional(IdSchema),
});
export type TimeEntryFilters = z.infer<typeof TimeEntryFiltersSchema>;
