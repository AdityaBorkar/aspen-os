import { z } from "zod";

import { AttendeeStatusSchema, AttendeeTypeSchema } from "#/schemas/enums";
import { EmailSchema, IdSchema } from "#/schemas/utils";

export const CreateAttendeeSchema = z.object({
	attendeeId: z.optional(z.nullable(IdSchema)),
	attendeeType: z.optional(AttendeeTypeSchema).default("user"),
	email: EmailSchema,
	eventId: IdSchema,
	name: z.optional(z.nullable(z.string())),
	optional: z.optional(z.boolean()).default(false),
	status: z.optional(AttendeeStatusSchema).default("invited"),
});
export type CreateAttendeeInput = z.infer<typeof CreateAttendeeSchema>;
export const UpdateAttendeeSchema = z.object({
	attendeeId: z.optional(z.nullable(IdSchema)),
	attendeeType: z.optional(AttendeeTypeSchema),
	email: z.optional(EmailSchema),
	name: z.optional(z.nullable(z.string())),
	optional: z.optional(z.boolean()),
	status: z.optional(AttendeeStatusSchema),
});
export type UpdateAttendeeInput = z.infer<typeof UpdateAttendeeSchema>;
export const AttendeeFiltersSchema = z.object({
	email: z.optional(z.string()),
	eventId: z.optional(IdSchema),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	status: z.optional(AttendeeStatusSchema),
});
export type AttendeeFilters = z.infer<typeof AttendeeFiltersSchema>;
