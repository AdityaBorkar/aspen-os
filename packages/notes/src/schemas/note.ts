import { IdSchema, JsonValueSchema, ScopeTypeSchema } from "@aspen-os/platform/server";
import { z } from "zod";

import { NotesAccessSchema, NoteTypeSchema } from "#/schemas/enums";

const MAX_BODY_LENGTH = 50_000;
const MAX_LIMIT = 100;
const MAX_SEARCH_LENGTH = 200;
const MAX_TAG_LENGTH = 64;
const MAX_TAGS = 20;
const MAX_TITLE_LENGTH = 255;
const DEFAULT_LIMIT = 50;
const SCOPE_PAIR_MESSAGE = "scopeType and scopeId must be provided together";
function isUnset(value: string | null | undefined): boolean {
	return value === undefined || value === null;
}
const TagSchema = z
	.string()
	.min(1, "Tag must not be empty")
	.max(MAX_TAG_LENGTH, `Tag must be at most ${MAX_TAG_LENGTH} characters`);
const TagsSchema = z.array(TagSchema).max(MAX_TAGS, `At most ${MAX_TAGS} tags`);
const BodySchema = z
	.string()
	.min(1, "Body is required")
	.refine((value) => value.trim() !== "", "Body must not be blank")
	.max(MAX_BODY_LENGTH, `Body must be at most ${MAX_BODY_LENGTH} characters`);
const TitleSchema = z
	.string()
	.max(MAX_TITLE_LENGTH, `Title must be at most ${MAX_TITLE_LENGTH} characters`);
const CreateNoteObject = z.object({
	access: z.optional(NotesAccessSchema).default("personal"),
	body: BodySchema,
	metadata: z.optional(z.record(z.string(), JsonValueSchema)),
	ownerId: z.optional(IdSchema),
	scopeId: z.optional(z.nullable(IdSchema)),
	scopeType: z.optional(z.nullable(ScopeTypeSchema)),
	tags: z.optional(TagsSchema).default([]),
	title: z.optional(z.nullable(TitleSchema)),
	type: z.optional(NoteTypeSchema).default("general"),
});
export const CreateNoteSchema = CreateNoteObject.refine(
	(value: z.infer<typeof CreateNoteObject>) => isUnset(value.scopeType) === isUnset(value.scopeId),
	SCOPE_PAIR_MESSAGE,
);
export type CreateNoteInput = z.infer<typeof CreateNoteSchema>;
const UpdateNoteObject = z.object({
	access: z.optional(NotesAccessSchema),
	body: z.optional(BodySchema),
	metadata: z.optional(z.record(z.string(), JsonValueSchema)),
	scopeId: z.optional(z.nullable(IdSchema)),
	scopeType: z.optional(z.nullable(ScopeTypeSchema)),
	tags: z.optional(TagsSchema),
	title: z.optional(z.nullable(TitleSchema)),
	type: z.optional(NoteTypeSchema),
});
export const UpdateNoteSchema = UpdateNoteObject.refine(
	(value: z.infer<typeof UpdateNoteObject>) => isUnset(value.scopeType) === isUnset(value.scopeId),
	SCOPE_PAIR_MESSAGE,
);
export type UpdateNoteInput = z.infer<typeof UpdateNoteSchema>;
const NoteFiltersObject = z.object({
	limit: z
		.optional(
			z
				.number()
				.int()
				.min(1, "Limit must be at least 1")
				.max(MAX_LIMIT, `Limit must be at most ${MAX_LIMIT}`),
		)
		.default(DEFAULT_LIMIT),
	offset: z.optional(z.number().int().min(0, "Offset must be at least 0")).default(0),
	scopeId: z.optional(z.string()),
	scopeType: z.optional(z.string()),
	search: z.optional(
		z.string().max(MAX_SEARCH_LENGTH, `Search must be at most ${MAX_SEARCH_LENGTH} characters`),
	),
	tags: z.optional(z.array(TagSchema)),
	type: z.optional(NoteTypeSchema),
});
export const NoteFiltersSchema = NoteFiltersObject.refine(
	(value: z.infer<typeof NoteFiltersObject>) => isUnset(value.scopeType) === isUnset(value.scopeId),
	SCOPE_PAIR_MESSAGE,
);
export type NoteFilters = z.infer<typeof NoteFiltersSchema>;
