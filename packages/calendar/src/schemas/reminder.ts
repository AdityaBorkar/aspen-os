import { z } from "zod";

import {
	CalendarAudienceTypeSchema,
	ReminderChannelSchema,
	ReminderIntervalSchema,
	ReminderTargetSchema,
	ReminderTypeSchema,
} from "#/schemas/enums";
import { REMINDER_TARGET } from "#/utils/constants";
import type { ReminderTarget } from "#/utils/constants";
/** Target types that must reference an existing row via `targetId`. */
export const TARGETS_REQUIRING_ID: ReadonlySet<ReminderTarget> = new Set([
	REMINDER_TARGET.EVENT,
	REMINDER_TARGET.FILE,
	REMINDER_TARGET.NOTE,
	REMINDER_TARGET.TASK,
]);
const ReminderBaseSchema = z.object({
	audienceId: z.optional(z.nullable(z.string())),
	audienceType: z.optional(CalendarAudienceTypeSchema).default("organization"),
	channel: z.optional(ReminderChannelSchema).default("pubsub"),
	interval: z.optional(z.nullable(ReminderIntervalSchema)),
	isRecurring: z.optional(z.boolean()).default(false),
	message: z.optional(z.nullable(z.string())),
	targetId: z.optional(z.nullable(z.string())),
	targetType: ReminderTargetSchema,
});
const OffsetReminderSchema = z.object({
	...ReminderBaseSchema.shape,
	offsetMinutes: z.number().int(),
	remindAt: z.optional(z.nullable(z.date())),
	type: z.literal("offset"),
});
function anchoredReminderSchema<TType extends "custom" | "due_date" | "overdue">(type: TType) {
	return z.object({
		...ReminderBaseSchema.shape,
		offsetMinutes: z.optional(z.nullable(z.number().int())),
		remindAt: z.date(),
		type: z.literal(type),
	});
}
/**
 * Discriminated union on `type`, so invalid states are unrepresentable:
 * `offset` requires `offsetMinutes` (its anchor resolves from the target or
 * the caller-supplied `remindAt`); every other type requires `remindAt`.
 */
export const CreateReminderSchema = z.discriminatedUnion("type", [
	OffsetReminderSchema,
	anchoredReminderSchema("custom"),
	anchoredReminderSchema("due_date"),
	anchoredReminderSchema("overdue"),
]);
export type CreateReminderInput = z.infer<typeof CreateReminderSchema>;
export const UpdateReminderSchema = z.object({
	audienceId: z.optional(z.nullable(z.string())),
	audienceType: z.optional(CalendarAudienceTypeSchema),
	channel: z.optional(ReminderChannelSchema),
	interval: z.optional(z.nullable(ReminderIntervalSchema)),
	isRecurring: z.optional(z.boolean()),
	message: z.optional(z.nullable(z.string())),
	offsetMinutes: z.optional(z.nullable(z.number().int())),
	remindAt: z.optional(z.nullable(z.date())),
});
export type UpdateReminderInput = z.infer<typeof UpdateReminderSchema>;
export const ReminderFiltersSchema = z.object({
	audienceId: z.optional(z.string()),
	audienceType: z.optional(CalendarAudienceTypeSchema),
	isSent: z.optional(z.boolean()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	targetId: z.optional(z.string()),
	targetType: z.optional(ReminderTargetSchema),
	type: z.optional(ReminderTypeSchema),
});
export type ReminderFilters = z.infer<typeof ReminderFiltersSchema>;
