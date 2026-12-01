import {
	array,
	boolean,
	integer,
	nullable,
	number,
	object,
	optional,
	pipe,
	record,
	string,
} from "valibot";
import type { InferOutput } from "valibot";

import {
	ChannelTypeSchema,
	NotificationChannelTypeSchema,
	NotificationSeveritySchema,
	NotificationStatusSchema,
	RecipientTypeSchema,
} from "#/server/comms/schemas/enums";
import { JsonValueSchema, MetadataSchema } from "#/server/comms/schemas/json";
import { EmailSchema, IdSchema, NameSchema, PhoneSchema } from "#/server/comms/schemas/utils";

export const RecipientSchema = object({
	email: optional(EmailSchema),
	id: IdSchema,
	name: optional(NameSchema),
	phone: optional(PhoneSchema),
	type: RecipientTypeSchema,
});

export type Recipient = InferOutput<typeof RecipientSchema>;

export const NotifySchema = object({
	body: optional(string()),
	channelTypes: optional(array(NotificationChannelTypeSchema)),
	metadata: optional(nullable(MetadataSchema)),
	recipient: RecipientSchema,
	severity: optional(NotificationSeveritySchema),
	sourceEntity: optional(
		object({
			id: string(),
			type: string(),
		}),
	),
	sourceModule: optional(string()),
	templateId: optional(IdSchema),
	templateParams: optional(record(string(), JsonValueSchema)),
	templateRef: optional(
		object({
			channelType: ChannelTypeSchema,
			name: NameSchema,
		}),
	),
	title: string(),
	type: string(),
});

export type NotifyInput = InferOutput<typeof NotifySchema>;

export const InboxFiltersSchema = object({
	fromDate: optional(string()),
	limit: optional(pipe(number(), integer())),
	offset: optional(pipe(number(), integer())),
	severity: optional(NotificationSeveritySchema),
	toDate: optional(string()),
	type: optional(string()),
	unreadOnly: optional(boolean()),
});

export type InboxFilters = InferOutput<typeof InboxFiltersSchema>;

export const GetInboxSchema = object({
	filters: optional(InboxFiltersSchema),
});

export type GetInboxInput = InferOutput<typeof GetInboxSchema>;

export const NotificationFiltersSchema = object({
	limit: optional(pipe(number(), integer())),
	offset: optional(pipe(number(), integer())),
	recipientId: optional(IdSchema),
	recipientType: optional(RecipientTypeSchema),
	severity: optional(NotificationSeveritySchema),
	status: optional(NotificationStatusSchema),
	type: optional(string()),
});

export type NotificationFilters = InferOutput<typeof NotificationFiltersSchema>;

export const ListNotificationsSchema = object({
	filters: optional(NotificationFiltersSchema),
});

export type ListNotificationsInput = InferOutput<typeof ListNotificationsSchema>;
