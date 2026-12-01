import { z } from "zod";

import { DraftStatusSchema, WorkspaceAccessSchema } from "#/schemas/enums";
import { JsonValueSchema } from "#/schemas/json";
import { IdSchema, TitleSchema } from "#/schemas/utils";

export const CreateDraftSchema = z.object({
	access: z.optional(WorkspaceAccessSchema).default("personal"),
	body: z.optional(z.string()).default(""),
	metadata: z.optional(z.record(z.string(), JsonValueSchema)),
	notes: z.optional(z.nullable(z.string())),
	ownerId: z.optional(z.string()),
	targetDomain: z.optional(z.nullable(z.string())),
	targetEntityId: z.optional(z.nullable(z.string())),
	targetEntityType: z.optional(z.nullable(z.string())),
	title: TitleSchema,
});
export type CreateDraftInput = z.infer<typeof CreateDraftSchema>;
export const UpdateDraftSchema = z.object({
	access: z.optional(WorkspaceAccessSchema),
	body: z.optional(z.string()),
	metadata: z.optional(z.record(z.string(), JsonValueSchema)),
	notes: z.optional(z.nullable(z.string())),
	targetDomain: z.optional(z.nullable(z.string())),
	targetEntityId: z.optional(z.nullable(z.string())),
	targetEntityType: z.optional(z.nullable(z.string())),
	title: z.optional(TitleSchema),
});
export type UpdateDraftInput = z.infer<typeof UpdateDraftSchema>;
export const DraftFiltersSchema = z.object({
	includeTrashed: z.optional(z.boolean()).default(false),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	search: z.optional(z.string()),
	status: z.optional(DraftStatusSchema),
	targetDomain: z.optional(z.string()),
});
export type DraftFilters = z.infer<typeof DraftFiltersSchema>;
export const RejectDraftSchema = z.object({
	id: IdSchema,
	rejectionReason: z.string().min(1, "Rejection reason is required"),
});
export type RejectDraftInput = z.infer<typeof RejectDraftSchema>;
export const PublishDraftSchema = z.object({
	id: IdSchema,
	targetDomain: z.optional(z.nullable(z.string())),
	targetEntityId: z.optional(z.nullable(z.string())),
	targetEntityType: z.optional(z.nullable(z.string())),
});
export type PublishDraftInput = z.infer<typeof PublishDraftSchema>;
export const CreateDraftCommentSchema = z.object({
	content: z.string().min(1, "Comment content is required"),
	draftId: IdSchema,
});
export type CreateDraftCommentInput = z.infer<typeof CreateDraftCommentSchema>;
export const ListDraftCommentsSchema = z.object({
	draftId: IdSchema,
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
});
export type ListDraftCommentsInput = z.infer<typeof ListDraftCommentsSchema>;
