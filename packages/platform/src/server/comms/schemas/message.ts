import { integer, number, object, optional, pipe } from "valibot";
import type { InferOutput } from "valibot";

import { ChannelTypeSchema, MessageStatusSchema } from "#/server/comms/schemas/enums";
import { IdSchema } from "#/server/comms/schemas/utils";

export const MessageFiltersSchema = object({
	channelId: optional(IdSchema),
	channelType: optional(ChannelTypeSchema),
	limit: optional(pipe(number(), integer())),
	notificationId: optional(IdSchema),
	offset: optional(pipe(number(), integer())),
	status: optional(MessageStatusSchema),
});

export type MessageFilters = InferOutput<typeof MessageFiltersSchema>;

export const ListMessagesSchema = object({
	filters: optional(MessageFiltersSchema),
});

export type ListMessagesInput = InferOutput<typeof ListMessagesSchema>;

export const RetryMessageSchema = object({
	id: IdSchema,
});

export type RetryMessageInput = InferOutput<typeof RetryMessageSchema>;
