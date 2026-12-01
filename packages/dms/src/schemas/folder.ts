import { z } from "zod";

import { SearchSortOrderSchema } from "#/schemas/search";
import { FileNameSchema, HexColorSchema } from "#/schemas/utils";

export const CreateFolderSchema = z.object({
	color: z.optional(z.nullable(HexColorSchema)),
	description: z.optional(z.nullable(z.string())),
	name: FileNameSchema,
	ownerId: z.string().min(1, "ownerId is required"),
	parentId: z.optional(z.nullable(z.string())),
});
export type CreateFolderInput = z.infer<typeof CreateFolderSchema>;
export const RenameFolderSchema = z.object({
	name: FileNameSchema,
});
export type RenameFolderInput = z.infer<typeof RenameFolderSchema>;
export const MoveFolderSchema = z.object({
	newParentId: z.optional(z.nullable(z.string())),
});
export type MoveFolderInput = z.infer<typeof MoveFolderSchema>;
export const UpdateFolderSchema = z.object({
	color: z.optional(z.nullable(HexColorSchema)),
	description: z.optional(z.nullable(z.string())),
});
export type UpdateFolderInput = z.infer<typeof UpdateFolderSchema>;
export const ListFolderOptionsSchema = z.object({
	limit: z.optional(z.number()).default(50),
	offset: z.optional(z.number()).default(0),
	search: z.optional(z.string()),
	sortBy: z.optional(z.string()).default("name"),
	sortOrder: z.optional(SearchSortOrderSchema).default("asc"),
});
export type ListFolderOptions = z.infer<typeof ListFolderOptionsSchema>;
