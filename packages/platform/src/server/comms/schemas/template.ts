import { boolean, integer, nullable, number, object, optional, pipe, string } from "valibot";
import type { InferOutput } from "valibot";

import { ChannelTypeSchema } from "#/server/comms/schemas/enums";
import { MetadataSchema } from "#/server/comms/schemas/json";
import { IdSchema, NameSchema } from "#/server/comms/schemas/utils";

export const CreateTemplateSchema = object({
	body: string(),
	channelType: ChannelTypeSchema,
	metadata: optional(nullable(MetadataSchema)),
	name: NameSchema,
	providerTemplateId: optional(nullable(string())),
	subject: optional(nullable(string())),
});

export type CreateTemplateInput = InferOutput<typeof CreateTemplateSchema>;

export const UpdateTemplateSchema = object({
	body: optional(string()),
	id: IdSchema,
	metadata: optional(nullable(MetadataSchema)),
	name: optional(NameSchema),
	providerTemplateId: optional(nullable(string())),
	subject: optional(nullable(string())),
});

export type UpdateTemplateInput = InferOutput<typeof UpdateTemplateSchema>;

export const TemplateFiltersSchema = object({
	channelType: optional(ChannelTypeSchema),
	isActive: optional(boolean()),
	limit: optional(pipe(number(), integer())),
	name: optional(string()),
	offset: optional(pipe(number(), integer())),
});

export type TemplateFilters = InferOutput<typeof TemplateFiltersSchema>;

export const ListTemplatesSchema = object({
	filters: optional(TemplateFiltersSchema),
});

export type ListTemplatesInput = InferOutput<typeof ListTemplatesSchema>;
