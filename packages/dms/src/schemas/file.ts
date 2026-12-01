import { z } from "zod";

import { CompressionModeSchema } from "#/schemas/enums";
import { JsonValueSchema } from "#/schemas/json";
import { FileNameSchema } from "#/schemas/utils";

export const CompressionOptionSchema = z.object({
	enabled: z.optional(z.boolean()).default(true),
	format: z.optional(z.string()),
	mode: CompressionModeSchema,
	quality: z.optional(z.number()),
});
export type CompressionOption = z.infer<typeof CompressionOptionSchema>;
export const MetadataSchema = z.record(z.string(), JsonValueSchema);
export const UploadFileSchema = z.object({
	batchId: z.optional(z.string()),
	body: z.unknown(),
	compression: z.optional(CompressionOptionSchema),
	contentType: z.string().min(1, "Content type is required"),
	description: z.optional(z.nullable(z.string())),
	folderId: z.optional(z.nullable(z.string())),
	labelIds: z.optional(z.array(z.string().min(1, "labelId is required"))),
	metadata: z.optional(MetadataSchema),
	name: FileNameSchema,
	ownerId: z.string(),
	uploadedBy: z.optional(z.string()),
});
export type UploadFileInput = z.infer<typeof UploadFileSchema>;
export const UploadBulkSchema = z.object({
	batchId: z.optional(z.string()),
	inputs: z.array(UploadFileSchema),
});
export type UploadBulkInput = z.infer<typeof UploadBulkSchema>;
export const UpdateFileSchema = z.object({
	body: z.optional(z.unknown()),
	compression: z.optional(CompressionOptionSchema),
	contentType: z.optional(z.string()),
	description: z.optional(z.nullable(z.string())),
	metadata: z.optional(MetadataSchema),
	name: z.optional(FileNameSchema),
	uploadedBy: z.optional(z.string()),
});
export type UpdateFileInput = z.infer<typeof UpdateFileSchema>;
export const AddMetadataSchema = z.object({
	key: z.string().min(1, "Metadata key is required"),
	value: JsonValueSchema,
});
export type AddMetadataInput = z.infer<typeof AddMetadataSchema>;
export const RemoveMetadataSchema = z.object({
	key: z.string().min(1, "Metadata key is required"),
});
export type RemoveMetadataInput = z.infer<typeof RemoveMetadataSchema>;
export const RenameFileSchema = z.object({
	name: FileNameSchema,
});
export type RenameFileInput = z.infer<typeof RenameFileSchema>;
export const MoveFileSchema = z.object({
	newFolderId: z.optional(z.nullable(z.string())),
});
export type MoveFileInput = z.infer<typeof MoveFileSchema>;
export const ClassifyFileSchema = z.object({
	classId: z.string().min(1, "classId is required"),
	fieldValues: z.optional(z.record(z.string(), JsonValueSchema)),
});
export type ClassifyFileInput = z.infer<typeof ClassifyFileSchema>;
export const NewVersionSchema = z.object({
	body: z.unknown(),
	compression: z.optional(CompressionOptionSchema),
	contentType: z.optional(z.string()),
	name: z.optional(FileNameSchema),
	uploadedBy: z.optional(z.string()),
});
export type NewVersionInput = z.infer<typeof NewVersionSchema>;
export const DownloadOptionsSchema = z.object({
	expiresIn: z.optional(z.number()).default(3600),
});
export type DownloadOptions = z.infer<typeof DownloadOptionsSchema>;
export const FolderDownloadLinkOptionsSchema = z.object({
	expiresIn: z.optional(z.number()).default(3600),
	includeSubfolders: z.optional(z.boolean()).default(true),
});
export type FolderDownloadLinkOptions = z.infer<typeof FolderDownloadLinkOptionsSchema>;
export const TriageFiltersSchema = z.object({
	batchId: z.optional(z.string()),
	classId: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	ownerId: z.optional(z.string()),
	search: z.optional(z.string()),
});
export type TriageFilters = z.infer<typeof TriageFiltersSchema>;
