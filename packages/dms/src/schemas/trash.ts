import { z } from "zod";

export const ListTrashOptionsSchema = z.object({
	classId: z.optional(z.string()),
	deletedBy: z.optional(z.string()),
	held: z.optional(z.boolean()),
	limit: z.optional(z.number()).default(50),
	offset: z.optional(z.number()).default(0),
	ownerId: z.optional(z.string()),
	search: z.optional(z.string()),
	status: z.optional(z.string()),
});
export type ListTrashOptions = z.infer<typeof ListTrashOptionsSchema>;
export const EmptyTrashOptionsSchema = z.object({
	ownerId: z.optional(z.string()),
});
export type EmptyTrashOptions = z.infer<typeof EmptyTrashOptionsSchema>;
