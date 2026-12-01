import { z } from "zod";

import { IdSchema } from "#/schemas/utils";

export const CreateAttachmentSchema = z.object({
	commentId: z.optional(z.nullable(IdSchema)),
	fileId: IdSchema,
	taskId: IdSchema,
	uploadedBy: IdSchema,
});
export type CreateAttachmentInput = z.infer<typeof CreateAttachmentSchema>;
export const CreateWatcherSchema = z.object({
	taskId: IdSchema,
	userId: IdSchema,
});
export type CreateWatcherInput = z.infer<typeof CreateWatcherSchema>;
