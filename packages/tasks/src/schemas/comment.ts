import { z } from "zod";

import { IdSchema } from "#/schemas/utils";

export const CreateCommentSchema = z.object({
	body: z.string().min(1, "Comment body is required"),
	parentId: z.optional(z.nullable(IdSchema)),
	taskId: IdSchema,
	userId: IdSchema,
});
export type CreateCommentInput = z.infer<typeof CreateCommentSchema>;
export const UpdateCommentSchema = z.object({
	body: z.optional(z.string().min(1, "Comment body cannot be empty")),
});
export type UpdateCommentInput = z.infer<typeof UpdateCommentSchema>;
